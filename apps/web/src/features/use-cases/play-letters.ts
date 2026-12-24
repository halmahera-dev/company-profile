import type { Photo } from "./use-cases";

/* A card opens its letters under the pointer. A chapter opens them once, when the reader arrives. */
export type LetterSurface = "card" | "chapter";

interface Letter {
  x: number;
  y: number;
  light: number;
  color: string;
  distance: number;
  chance: number;
  pace: number;
}

const LETTERS = "+xxX00888SS##@@";
const FRAME_MS = 33;

const letterSizes = {
  card: { width: 7, height: 11.5, fontPx: 9.5 },
  chapter: { width: 8, height: 13, fontPx: 10 },
};

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smooth(value: number) {
  const share = clamp(value);
  return share * share * (3 - 2 * share);
}

/* The same numbers always give the same result, so a photo keeps its letters when it is resized. */
function chanceAt(a: number, b: number) {
  const value = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function loadImage(source: string) {
  const image = new Image();
  image.src = source;
  return image.decode().then(() => image);
}

function whenLoaded(image: HTMLImageElement, signal: AbortSignal) {
  if (image.complete && image.naturalWidth > 0) return Promise.resolve();
  return new Promise<void>(function waitForLoad(resolve) {
    image.addEventListener("load", () => resolve(), { once: true, signal });
  });
}

/* A bright version of the colour around a letter, so it blends with its subject and still stands out. */
function tintedColor(color: number[], brightness: number) {
  const grey = color[0] * 0.3 + color[1] * 0.59 + color[2] * 0.11;
  const hue = color.map((channel) => channel - grey);
  const strongest = Math.max(1, ...hue.map(Math.abs));
  const strength = Math.min(5, 90 / strongest);
  const lifted = Math.min(235, Math.max(185, brightness + 135));
  const channels = hue.map((channel) =>
    Math.round(clamp((lifted + channel * strength) / 255) * 255),
  );
  return `rgb(${channels})`;
}

/* Reads the photo once for each size: which cells get a letter, how bright it is and in which colour. */
function placeLetters(
  photo: Photo,
  image: HTMLImageElement,
  mask: HTMLImageElement,
  cell: { width: number; height: number },
  frame: { width: number; height: number },
) {
  const { offsetWidth: width, offsetHeight: height, offsetLeft: left, offsetTop: top } = image;
  const columns = Math.ceil(width / cell.width);
  const rows = Math.ceil(height / cell.height);
  const sampler = document.createElement("canvas");
  sampler.width = columns;
  sampler.height = rows;
  const context = sampler.getContext("2d", { willReadFrequently: true })!;
  context.imageSmoothingQuality = "high";

  function readPixels(picture: HTMLImageElement) {
    context.drawImage(picture, 0, 0, width / cell.width, height / cell.height);
    return context.getImageData(0, 0, columns, rows).data;
  }

  const allowed = readPixels(mask);
  const pixels = readPixels(image);
  const spots: { column: number; row: number; brightness: number }[] = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const at = (row * columns + column) * 4;
      if (allowed[at] <= 128) continue;
      if (photo.lettersEnd && column / columns >= photo.lettersEnd) continue;
      const brightness = pixels[at] * 0.3 + pixels[at + 1] * 0.59 + pixels[at + 2] * 0.11;
      spots.push({ column, row, brightness });
    }
  }
  const sorted = spots.map((spot) => spot.brightness).sort((a, b) => a - b);
  const brightest = Math.max(30, sorted[Math.floor(sorted.length * 0.95)] ?? 255);
  const ratio = photo.width / photo.height;

  function distanceTo(point: { x: number; y: number }, column: number, row: number) {
    const across = (column + 0.5) / columns;
    const down = (row + 0.5) / rows;
    return Math.hypot((across - point.x) * ratio, down - point.y);
  }

  /* One cell alone can be almost black, so its neighbours on the same subject count too. */
  function colorAround(column: number, row: number) {
    const sum = [0, 0, 0];
    for (let y = Math.max(0, row - 2); y <= Math.min(rows - 1, row + 2); y++) {
      for (let x = Math.max(0, column - 2); x <= Math.min(columns - 1, column + 2); x++) {
        const at = (y * columns + x) * 4;
        if (allowed[at] <= 128) continue;
        for (let channel = 0; channel < 3; channel++) sum[channel] += pixels[at + channel];
      }
    }
    const total = Math.max(1, sum[0] + sum[1] + sum[2]);
    return sum.map((channel) => (channel / total) * 255);
  }

  const letters: Letter[] = [];
  for (const { column, row, brightness } of spots) {
    const x = left + column * cell.width;
    const y = top + row * cell.height;
    if (x < -cell.width || x > frame.width || y < -cell.height || y > frame.height) continue;

    const chance = chanceAt(row, column);
    const { face } = photo;
    if (face && distanceTo(face, column, row) < face.radius * (0.92 + chance * 0.16)) continue;

    const light = Math.min(1, brightness / brightest);
    const cluster =
      0.5 +
      0.5 *
        Math.sin(column * 0.31 + row * 0.9 + 3 * chanceAt(row, 7)) *
        Math.cos(row * 0.47 - column * 0.13);
    if (light < 0.1 || chance > (0.62 + 0.6 * light) * (0.5 + 0.65 * cluster)) continue;

    const edgeNoise = (chanceAt(column, row) - 0.5) * 0.16 * (photo.lettersReach.full / 0.62);
    letters.push({
      x: x + cell.width / 2,
      y: y + cell.height / 2,
      light,
      color: tintedColor(colorAround(column, row), brightness * photo.brightness),
      distance: distanceTo(photo.lettersStart, column, row) + edgeNoise,
      chance,
      pace: chanceAt(column * 7, row * 3),
    });
  }
  return letters;
}

/* Letters gather on part of a photo and slowly change. Returns a function that stops them. */
export function playLetters(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  photo: Photo,
  surface: LetterSurface,
) {
  const frame = canvas.parentElement!;
  const context = canvas.getContext("2d")!;
  const letterSize = letterSizes[surface];
  const { full, cardAtRest, chapterAtRest } = photo.lettersReach;
  const restReach = surface === "card" ? cardAtRest : chapterAtRest;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cleanup = new AbortController();
  const { signal } = cleanup;

  let mask: HTMLImageElement | null = null;
  let letters: Letter[] = [];
  let openness = 0;
  let targetOpenness = 0;
  let isInView = false;
  let clock = 4000;
  let lastFrame = 0;
  let frameId = 0;

  function draw() {
    const pixelRatio = canvas.width / canvas.clientWidth;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    context.font = `600 ${letterSize.fontPx}px "SF Mono", ui-monospace, Menlo, Consolas, monospace`;
    context.textAlign = "center";
    context.textBaseline = "middle";

    const reach = restReach + (full - restReach) * openness;
    const softEdge = 0.12 * (full / 0.62);
    for (const letter of letters) {
      const presence = smooth((reach - letter.distance) / softEdge);
      if (presence < 0.03) continue;
      const turns = clock * 0.00045 * (0.5 + letter.pace) + letter.chance * 9;
      const turn = Math.floor(turns);
      const sinceTurn = turns - turn;
      const flicker = chanceAt(turn, letter.pace * 99);
      const fade = Math.min(1, sinceTurn * 5, (1 - sinceTurn) * 5 + 0.35);
      context.globalAlpha =
        presence * (0.52 + 0.22 * flicker) * fade * (0.85 + 0.15 * letter.light);
      context.fillStyle = letter.color;
      const step = Math.floor(letter.light * 15 + (flicker - 0.5) * 2.4);
      context.fillText(LETTERS[Math.min(14, Math.max(0, step))], letter.x, letter.y);
    }
  }

  function tick(now: number) {
    frameId = requestAnimationFrame(tick);
    const elapsed = now - lastFrame;
    if (elapsed < FRAME_MS) return;
    lastFrame = now;
    clock += Math.min(60, elapsed);
    const easeMs = surface === "chapter" ? 650 : targetOpenness ? 300 : 180;
    openness += (targetOpenness - openness) * (1 - Math.exp(-Math.min(60, elapsed) / easeMs));
    draw();
  }

  /* With reduced motion the letters stand still and fully open. */
  function update() {
    const shouldPlay = isInView && letters.length > 0 && !reducedMotion.matches;
    if (shouldPlay && !frameId) {
      frameId = requestAnimationFrame(tick);
    } else if (!shouldPlay && frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
    if (reducedMotion.matches && letters.length > 0) {
      openness = surface === "chapter" ? 1 : targetOpenness;
      draw();
    }
  }

  function open(isOpen: boolean) {
    targetOpenness = Number(isOpen);
    update();
  }

  function resize() {
    if (!mask || !frame.clientWidth) return;
    const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(frame.clientWidth * pixelRatio);
    canvas.height = Math.round(frame.clientHeight * pixelRatio);
    letters = placeLetters(photo, image, mask, letterSize, {
      width: frame.clientWidth,
      height: frame.clientHeight,
    });
    draw();
    update();
  }

  const sizes = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(
    function onVisibility([entry]) {
      isInView = entry.isIntersecting;
      if (surface === "chapter" && entry.intersectionRatio > 0.3) targetOpenness = 1;
      update();
    },
    { threshold: [0, 0.31] },
  );
  visibility.observe(frame);
  reducedMotion.addEventListener("change", update, { signal });

  const link = surface === "card" && canvas.closest("a");
  if (link) {
    link.addEventListener("pointerenter", (event) => event.pointerType === "mouse" && open(true), {
      signal,
    });
    link.addEventListener("pointerleave", () => open(false), { signal });
    link.addEventListener("focus", () => open(link.matches(":focus-visible")), { signal });
    link.addEventListener("blur", () => open(false), { signal });
  }

  async function start() {
    await whenLoaded(image, signal);
    mask = await loadImage(photo.letterMask);
    if (!signal.aborted) sizes.observe(frame);
  }
  start().catch(function reportMissingMask(error) {
    if (!signal.aborted) console.error("The letters of a photo did not load", error);
  });

  return function stopLetters() {
    cleanup.abort();
    sizes.disconnect();
    visibility.disconnect();
    cancelAnimationFrame(frameId);
  };
}
