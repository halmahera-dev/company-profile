import { type View, groundColor, palette, PERSON, rgb, WAVE_REST_ANGLE, waveAngle } from "./dots";
import { drawLightGround } from "./light-art";
import { clamp, mix, random, smooth } from "./math";

const CHILD = [".##.", ".##.", "....", "####", ".##.", ".##.", ".##."];

/* One block of a person on the horizon, in pixels. */
const BLOCK_PX = 3.9;
/* One block of the large person in the next scene, in scene units. */
const LARGE_BLOCK = 30;

interface Person {
  across: number;
  isChild: boolean;
  /* The camera closes in on this one, who becomes the person of the next scene. */
  isChosen: boolean;
  wave: number;
  lift: number;
}

interface Horizon {
  centerX: number;
  centerY: number;
  radius: number;
  /* On a light page the ground is drawn on every frame instead. */
  picture: HTMLCanvasElement | null;
}

interface OpeningFrame {
  view: View;
  time: number;
  isStill: boolean;
  /* 0 on the horizon, 1 when the camera has arrived at the chosen person. */
  closeness: number;
  alpha: number;
  /* How much of the next scene has arrived. */
  arrival: number;
  landing: { x: number; y: number };
  pointer: { x: number; y: number } | null;
}

function makePeople(spots: { across: number; isChild?: boolean; isChosen?: boolean }[]) {
  return spots.map(function toPerson(spot): Person {
    return { isChild: false, isChosen: false, wave: 0, lift: 0, ...spot };
  });
}

function makeCrowd() {
  return makePeople([
    { across: 0.11 },
    { across: 0.131, isChild: true },
    { across: 0.153 },
    { across: 0.297 },
    { across: 0.32 },
    { across: 0.451 },
    { across: 0.47 },
    { across: 0.57 },
    { across: 0.592 },
    { across: 0.609, isChild: true },
    { across: 0.628 },
    { across: 0.71, isChosen: true },
    { across: 0.823 },
    { across: 0.845, isChild: true },
    { across: 0.919 },
  ]);
}

/* Narrow stages get fewer people, spaced so they do not overlap. */
function makeSmallCrowd() {
  return makePeople([
    { across: 0.1 },
    { across: 0.165, isChild: true },
    { across: 0.38 },
    { across: 0.46 },
    { across: 0.6 },
    { across: 0.665, isChild: true },
    { across: 0.84, isChosen: true },
  ]);
}

/* The planet leaves open sky under the text, but always stays on the screen. */
function horizonTop(widthPx: number, heightPx: number, textBottom: number) {
  const usual = heightPx * (widthPx < 1000 ? 0.72 : 0.733);
  return Math.min(Math.max(usual, textBottom + 130), heightPx * 0.85);
}

function makeHorizon(view: View, textBottom: number): Horizon {
  const { widthPx: width, heightPx: height } = view;
  const radius = Math.max(1500, width * 2.4);
  const centerX = width * (width < 640 ? 0.6 : 0.64);
  const centerY = horizonTop(width, height, textBottom) + radius;
  const picture = palette.isLight ? null : paintHorizon(view, centerX, centerY, radius);
  return { centerX, centerY, radius, picture };
}

function paintHorizon(view: View, centerX: number, centerY: number, radius: number) {
  const { widthPx: width, heightPx: height, pixelRatio } = view;
  const top = centerY - radius;
  const picture = document.createElement("canvas");
  picture.width = Math.round(width * pixelRatio);
  picture.height = Math.round(height * pixelRatio);
  const context = picture.getContext("2d")!;

  // The air above the edge: a soft ring of alpha, then the ground colours painted into it.
  const air = Math.max(height * 0.2, 90);
  const ring = context.createRadialGradient(
    centerX * pixelRatio,
    centerY * pixelRatio,
    (radius - air * 0.8) * pixelRatio,
    centerX * pixelRatio,
    centerY * pixelRatio,
    (radius + air) * pixelRatio,
  );
  const airStops = [
    [-0.8, 0],
    [-0.3, 0.09],
    [0, 0.34],
    [0.12, 0.19],
    [0.4, 0.06],
    [1, 0],
  ];
  for (const [altitude, alpha] of airStops) {
    ring.addColorStop((altitude + 0.8) / 1.8, `rgba(0,0,0,${alpha})`);
  }
  context.fillStyle = ring;
  context.fillRect(0, 0, picture.width, picture.height);

  const sunlight = context.createLinearGradient(0, 0, picture.width, 0);
  for (const across of [0, 0.2, 0.4, 0.55, 0.72, 0.86, 1]) {
    const distance = (across * width - centerX) / width;
    const strength = Math.max(0, 1 - Math.abs(distance) / 0.95) ** 1.1;
    const color = groundColor(distance * 1.5).map(Math.round);
    sunlight.addColorStop(across, `rgba(${color},${(0.12 + 0.88 * strength).toFixed(2)})`);
  }
  context.globalCompositeOperation = "source-in";
  context.fillStyle = sunlight;
  context.fillRect(0, 0, picture.width, picture.height);
  context.globalCompositeOperation = "source-over";

  // The ground: rings of dots that thin out and darken with depth.
  let ringRadius = radius;
  let gap = 2.4;
  for (let line = 0; ringRadius > radius - (height - top) * 1.5 && line < 90; line++) {
    const depth = line / 70;
    const isEdge = line < 4;
    const step = (isEdge ? 2.4 : 3.6) / ringRadius;
    const size = Math.max(1, Math.round((isEdge ? 1.8 : 1.5) * pixelRatio));
    const halfAngle = Math.asin(Math.min(1, (width * 1.1) / ringRadius));
    for (let angle = -halfAngle; angle < halfAngle; angle += step) {
      const x = centerX + Math.sin(angle) * ringRadius;
      const y = centerY - Math.cos(angle) * ringRadius;
      if (x < 0 || x > width || y > height) continue;
      const distance = (x - centerX) / width;
      const shine =
        line < 3 ? 0.42 * Math.max(0, 1 - Math.abs(distance) / 0.5) ** 1.5 * (1 - line / 3) : 0;
      const [red, green, blue] = groundColor(distance * 1.5).map(
        (channel) => mix(channel, 255, shine) * (1 - 0.35 * depth),
      );
      const fade = isEdge ? 1 - line * 0.08 : 0.8 * (1 - depth) ** 2.4;
      context.fillStyle = rgb([red, green, blue]);
      context.globalAlpha = clamp(fade * (1 - 0.55 * Math.min(1, Math.abs(distance))), 0, 1);
      context.fillRect(Math.round(x * pixelRatio), Math.round(y * pixelRatio), size, size);
    }
    ringRadius -= gap;
    gap *= 1.035;
  }
  return picture;
}

/* One person at any size. Up close, every block opens into nine dots. */
function drawPerson(
  context: CanvasRenderingContext2D,
  pixelRatio: number,
  person: { x: number; y: number; block: number; isChild: boolean; lift: number; angle: number },
) {
  const { block, isChild, lift, angle } = person;
  const rows = isChild ? CHILD : PERSON;
  const columns = rows[0].length;
  const left = person.x - (columns * block) / 2;
  const top = person.y - rows.length * block;
  const detail = smooth((block - 9) / 11);
  const dot = block / 3;
  const alpha = context.globalAlpha;

  function drawSquare(x: number, y: number, pitch: number) {
    const gap = Math.max(1, Math.round(pitch * 0.2 * pixelRatio));
    const startX = Math.round(x * pixelRatio);
    const startY = Math.round(y * pixelRatio);
    context.fillRect(
      startX,
      startY,
      Math.max(1, Math.round((x + pitch) * pixelRatio) - startX - gap),
      Math.max(1, Math.round((y + pitch) * pixelRatio) - startY - gap),
    );
  }

  rows.forEach(function drawRow(row, rowIndex) {
    [...row].forEach(function drawBlock(cell, columnIndex) {
      if (cell !== "#") return;
      const x = left + columnIndex * block;
      const y = top + rowIndex * block;
      if (detail < 1) {
        context.globalAlpha = alpha * (1 - detail);
        drawSquare(x, y, block);
      }
      if (detail === 0) return;
      context.globalAlpha = alpha * Math.min(1, detail * 2);
      for (let a = 0; a < 3; a++) {
        for (let b = 0; b < 3; b++) drawSquare(x + a * dot, y + b * dot, dot);
      }
    });
  });
  context.globalAlpha = alpha;

  if (lift <= 0.02) return;
  if (detail === 0) {
    const shoulderRow = isChild ? 3 : 4;
    for (let along = 0; along < Math.round(3 * lift); along++) {
      const shift = Math.round(-along / Math.tan(angle));
      drawSquare(left + (columns + shift) * block, top + (shoulderRow - along) * block, block);
    }
    return;
  }
  for (let along = 0; along < Math.round(9 * lift); along++) {
    const shift = Math.round(-along / Math.tan(angle));
    for (let across = 0; across < 3; across++) {
      drawSquare(left + (columns * 3 + shift + across) * dot, top + (11 - along) * dot, dot);
    }
  }
}

/* People on a horizon. As the reader scrolls, the camera closes in on one of them. */
export function createOpening() {
  const crowd = makeCrowd();
  const smallCrowd = makeSmallCrowd();
  const stars = Array.from({ length: palette.isLight ? 0 : 240 }, function makeStar() {
    return { turn: random(), altitude: random() ** 1.6, light: 0.2 + 0.7 * random() };
  });
  let horizon: Horizon | null = null;
  let lastTime = 0;

  function peopleFor(widthPx: number) {
    return widthPx < 1000 ? smallCrowd : crowd;
  }

  function groundY(x: number) {
    if (!horizon) return 0;
    const { centerX, centerY, radius } = horizon;
    return centerY - Math.sqrt(radius ** 2 - (x - centerX) ** 2) + 1;
  }

  function resize(view: View, textBottom: number) {
    horizon = makeHorizon(view, textBottom);
  }

  /* Where the chosen person stands on the horizon, in pixels. */
  function chosenSpot(view: View) {
    const chosen = peopleFor(view.widthPx).find((person) => person.isChosen)!;
    const x = chosen.across * view.widthPx;
    return { x, y: groundY(x) };
  }

  function draw(context: CanvasRenderingContext2D, frame: OpeningFrame) {
    if (!horizon) return;
    const { view, isStill, closeness, arrival, landing, pointer } = frame;
    const { widthPx, heightPx, pixelRatio } = view;
    const time = isStill ? 9 : frame.time;
    const appear = isStill ? 1 : 1 - (1 - clamp(time / 1.5, 0, 1)) ** 4;
    const elapsed = clamp(frame.time - lastTime, 0, 0.05);
    lastTime = frame.time;

    const start = chosenSpot(view);
    const zoom = ((LARGE_BLOCK * view.zoom) / BLOCK_PX) ** closeness;
    const focusX = mix(start.x, landing.x, closeness);
    const focusY = mix(start.y, landing.y, closeness) + (1 - appear) * heightPx * 0.16;
    const planetAlpha = appear * frame.alpha * (1 - smooth((closeness - 0.16) / 0.34));

    function groundLevelAt(x: number) {
      const homeX = start.x + (x - focusX) / zoom;
      const onHorizon = focusY + (groundY(homeX) - start.y) * zoom;
      const groundReach = view.halfWidth * view.zoom * 1.28 * (1.5 - 0.5 * closeness);
      const onHill = focusY + 58 * view.zoom * ((x - focusX) / groundReach) ** 2;
      return mix(onHorizon, onHill, arrival);
    }

    if (palette.isLight) {
      const soleGap = mix(1, 2 * view.zoom, closeness);
      drawLightGround(context, view, {
        pitch: 7 * ((LARGE_BLOCK * view.zoom) / 3 / 7) ** closeness,
        focusX,
        alpha: appear * frame.alpha,
        edgeAt: (x) => groundLevelAt(x) - soleGap,
      });
    }

    if (horizon.picture && planetAlpha > 0.01) {
      context.globalAlpha = planetAlpha;
      context.imageSmoothingEnabled = false;
      context.drawImage(
        horizon.picture,
        Math.round((focusX - start.x * zoom) * pixelRatio),
        Math.round((focusY - start.y * zoom) * pixelRatio),
        Math.round(horizon.picture.width * zoom),
        Math.round(horizon.picture.height * zoom),
      );
      const starSize = Math.max(1, Math.round(1.5 * pixelRatio));
      context.fillStyle = rgb(palette.ink);
      for (const star of stars) {
        const reach = horizon.radius - 6 - star.altitude * heightPx * 0.42;
        const angle = (((star.turn + time * 0.0035) % 1) - 0.5) * 1.3;
        const x = focusX + (horizon.centerX + Math.sin(angle) * reach - start.x) * zoom;
        const y = focusY + (horizon.centerY - Math.cos(angle) * reach - start.y) * zoom;
        if (x < 0 || x > widthPx || y > heightPx) continue;
        context.globalAlpha = planetAlpha * star.light * (1 - star.altitude) * 0.8;
        context.fillRect(
          Math.round(x * pixelRatio),
          Math.round(y * pixelRatio),
          starSize,
          starSize,
        );
      }
    }

    context.fillStyle = rgb(palette.ink);
    context.globalAlpha = appear * frame.alpha;
    peopleFor(widthPx).forEach(function drawOne(person, index) {
      const homeX = person.across * widthPx;
      const x = focusX + (homeX - start.x) * zoom;
      const y = groundLevelAt(x);

      const greetingStart = 1 + person.across * 1.1;
      const isGreeting = time > greetingStart && time < greetingStart + 1.1;
      const isNearPointer =
        closeness < 0.05 &&
        pointer !== null &&
        Math.hypot(pointer.x - x, (pointer.y - y + 22) * 0.8) < 96;
      if (isStill) {
        person.lift = index % 5 === 3 ? 1 : 0;
      } else {
        const target = isGreeting || isNearPointer ? 1 : 0;
        person.lift += (target - person.lift) * (1 - Math.exp(-elapsed * (target ? 16 : 9)));
      }
      person.wave = person.lift > 0.1 ? person.wave + elapsed * 11 : 0;
      if (x < -9 * BLOCK_PX * zoom || x > widthPx + 6 * BLOCK_PX * zoom) return;

      // The chosen person raises the arm to where the next scene starts its wave.
      const ownAngle = WAVE_REST_ANGLE + Math.sin(person.wave) * 0.34;
      drawPerson(context, pixelRatio, {
        x,
        y,
        block: BLOCK_PX * zoom,
        isChild: person.isChild,
        lift: person.isChosen
          ? Math.max(person.lift, smooth((closeness - 0.5) / 0.35))
          : person.lift,
        angle: person.isChosen ? mix(ownAngle, waveAngle(0.38), smooth(closeness * 2)) : ownAngle,
      });
    });
    context.globalAlpha = 1;
  }

  return { resize, draw, chosenSpot };
}
