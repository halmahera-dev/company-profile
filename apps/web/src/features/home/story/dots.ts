import { clamp, mix, random, randomSpread, smooth } from "./math";

/* Every scene is drawn in this space, then scaled to fit the stage. */
export const SCENE_WIDTH = 720;
export const SCENE_HEIGHT = 600;
export const SCENE_CENTER = SCENE_WIDTH / 2;

/* One set of dots is shared by every scene, so each thing can turn into the next. */
export const DOT_COUNT = 2600;

export type Color = [number, number, number];

const ROSE: Color = [255, 35, 87];
const INDIGO: Color = [97, 95, 255];

interface Palette {
  ink: Color;
  line: Color;
  ramp: Color[];
  isLight: boolean;
}

const nightPalette: Palette = {
  ink: [247, 248, 248],
  line: [208, 211, 217],
  ramp: [INDIGO, ROSE],
  isLight: false,
};
/* The ramp goes from --brand-far to --brand of the light theme, through purple, so the middle stays strong. */
const dayPalette: Palette = {
  ink: [38, 37, 30],
  line: [107, 103, 93],
  ramp: [
    [81, 68, 240],
    [141, 50, 226],
    [187, 32, 191],
    [221, 5, 140],
    [244, 11, 77],
  ],
  isLight: true,
};

/* Dots keep the colour they are made with, so choose the palette before making them. */
export let palette = nightPalette;

export function choosePalette(isLight: boolean) {
  palette = isLight ? dayPalette : nightPalette;
}

/* What a frame needs to know about the stage. Lengths ending in "px" are screen pixels, the rest are scene units. */
export interface View {
  widthPx: number;
  heightPx: number;
  pixelRatio: number;
  isWide: boolean;
  zoom: number;
  halfWidth: number;
  height: number;
  offsetX: number;
}

export interface Placement {
  x: number;
  y: number;
  size: number;
  alpha: number;
}

export type LayerName = "window" | "panel" | "engine";

export interface Dot {
  x: number;
  y: number;
  size: number;
  color: Color;
  alpha: number;
  place?: (out: Placement, time: number, view: View) => void;
  /* A dot of a picture stands where that picture stands. x and y are shares of its size. */
  layer?: LayerName;
  isPerson?: boolean;
}

export interface Cloud {
  dots: Dot[];
  /* For pictures: the size of one dot, as a share of the picture's width. */
  cell: number;
}

export function rgb(color: Color) {
  return `rgb(${color[0] | 0},${color[1] | 0},${color[2] | 0})`;
}

export function mixColor(from: Color, to: Color, share: number): Color {
  return [mix(from[0], to[0], share), mix(from[1], to[1], share), mix(from[2], to[2], share)];
}

/* 0 is the indigo end, 1 is the rose end. */
export function rampColor(share: number): Color {
  const { ramp } = palette;
  const position = clamp(share, 0, 1) * (ramp.length - 1);
  const start = Math.min(ramp.length - 2, Math.floor(position));
  return mixColor(ramp[start], ramp[start + 1], position - start);
}

/* Rose is a light, not a paint: indigo on the far side, rose where the light falls, white where it shines. */
function litColor(shadow: number) {
  return rampColor(1 - shadow);
}

export function litBall(x: number, y: number, shadowStrength = 1): Color {
  const color = litColor((0.5 - (x * 0.6 + y * 0.8) * 0.62) * shadowStrength);
  if (palette.isLight) {
    const core = 0.45 * clamp(1 - Math.hypot(x, y) / 0.85, 0, 1) ** 1.2;
    return mixColor(color, [255, 255, 255], core);
  }
  const shine = 0.5 * clamp(1 - Math.hypot(x + 0.35, y + 0.4) / 1.05, 0, 1);
  const shade = 1 - 0.3 * clamp((Math.hypot(x, y) - 0.5) / 0.6, 0, 1);
  return mixColor(color, [255, 255, 255], shine).map((channel) => channel * shade) as Color;
}

/* The ground turns from indigo to rose, from left (-1) to right (1). */
export function groundColor(across: number) {
  return litColor(0.9 * smooth((-across - 0.12) / 1.05));
}

export function glowColors() {
  return [
    { color: ROSE, shift: 0.3 },
    { color: INDIGO, shift: -0.3 },
  ];
}

export function fillCloud(dots: Dot[], makeDot: () => Dot, cell = 0): Cloud {
  const filled = dots.slice(0, DOT_COUNT);
  while (filled.length < DOT_COUNT) filled.push(makeDot());
  return { dots: filled, cell };
}

export const HORIZON_Y = 488;

export function makeGroundDot(): Dot {
  const across = random() * 2 - 1;
  const depth = random() ** 1.9;
  return {
    x: 0,
    y: 0,
    size: 2,
    color: groundColor(across),
    // On a light page the ground is made of blocks instead.
    alpha: palette.isLight ? 0 : (0.95 * (1 - depth) ** 2 + 0.05) * (1 - 0.6 * across * across),
    place(out, _time, view) {
      out.x = SCENE_CENTER + across * view.halfWidth * 1.28;
      out.y = HORIZON_Y + 58 * across * across + depth * 110;
    },
  };
}

function makeSkyDot(): Dot {
  const across = random() * 2 - 1;
  const down = random();
  return {
    x: 0,
    y: 0,
    size: 2,
    color: palette.ink,
    // Dark stars on a light page look like dust.
    alpha: palette.isLight ? 0 : 0.05 + 0.25 * random() ** 2,
    place(out, _time, view) {
      out.x = SCENE_CENTER + across * view.halfWidth * 1.28;
      out.y = SCENE_HEIGHT / 2 + (down - 0.5) * view.height;
    },
  };
}

/* The person of the first scene. Each block of the figure is nine dots. */
export const PERSON = [
  ".###.",
  ".###.",
  ".....",
  "#####",
  "#####",
  "#####",
  ".###.",
  ".#.#.",
  ".#.#.",
  ".#.#.",
  ".#.#.",
];

export const WAVE_REST_ANGLE = -1.02;

/* The arm waves around the shoulder, and the wave settles after 2.6 seconds. */
export function waveAngle(time: number) {
  const settled = Math.min(1, time / 2.6);
  return WAVE_REST_ANGLE + Math.sin(time * 7) * 0.34 * (1 - settled * settled);
}

export function makePersonCloud(): Cloud {
  const pitch = 10;
  const block = pitch * 3;
  const left = SCENE_CENTER - (5 * block) / 2;
  const top = HORIZON_Y - PERSON.length * block + 2;
  const dots: Dot[] = [];
  const base = { size: 8, color: palette.ink, alpha: 1, isPerson: true };

  PERSON.forEach(function addRow(row, rowIndex) {
    [...row].forEach(function addBlock(cell, columnIndex) {
      if (cell !== "#") return;
      for (let a = 0; a < 3; a++) {
        for (let b = 0; b < 3; b++) {
          dots.push({
            ...base,
            x: left + columnIndex * block + a * pitch,
            y: top + rowIndex * block + b * pitch,
          });
        }
      }
    });
  });

  const shoulderX = left + 5 * block + pitch;
  const shoulderY = top + 3 * block + pitch;
  for (let along = 0; along < 9; along++) {
    for (let across = 0; across < 3; across++) {
      dots.push({
        ...base,
        x: shoulderX + along * pitch * 0.4,
        y: shoulderY - along * pitch,
        place(out, time) {
          // Whole rows only, so the arm never tears.
          const shift = Math.round(-along / Math.tan(waveAngle(time)));
          out.x = shoulderX + (shift + across - 1) * pitch;
          out.y = shoulderY + (1 - along) * pitch;
        },
      });
    }
  }
  return fillCloud(dots, makeGroundDot);
}

/* A slow galaxy with one lit heart. */
export function makeGalaxyCloud(): Cloud {
  const centerY = SCENE_HEIGHT / 2;
  const pitch = 8;
  const armDots = 1070;
  const tiltCos = Math.cos(-0.2);
  const tiltSin = Math.sin(-0.2);
  const dots: Dot[] = [];

  for (let column = -3; column <= 3; column++) {
    for (let row = -3; row <= 3; row++) {
      if (column * column + row * row > 10) continue;
      dots.push({
        x: SCENE_CENTER + column * pitch,
        y: centerY + row * pitch,
        size: 7,
        color: litBall((column * pitch) / 28, (row * pitch) / 28),
        alpha: 1,
        place(out, time) {
          out.alpha = 0.9 + 0.1 * Math.sin(time * 1.8);
        },
      });
    }
  }

  for (let index = 0; index < armDots; index++) {
    const radius = 44 + 300 * random() ** 0.95;
    const outward = radius / 344;
    const arm = random() < 0.5 ? 0 : Math.PI;
    const startAngle =
      arm + 4.2 * Math.log(outward * 6 + 0.6) + randomSpread() * (0.42 + 0.4 * (1 - outward));
    const light = (0.95 - 0.62 * outward) * (0.4 + 0.6 * random());
    dots.push({
      x: 0,
      y: 0,
      // A weak star is see-through in the dark, and small on a light page.
      size: palette.isLight ? 4.2 * Math.sqrt(light) : 3,
      color: palette.ink,
      alpha: palette.isLight ? 1 : light,
      place(out, time) {
        const angle = startAngle + time * 0.2;
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle) * 0.42;
        out.x = SCENE_CENTER + x * tiltCos - y * tiltSin;
        out.y = centerY + x * tiltSin + y * tiltCos;
        if (palette.isLight) {
          // Dark dots would cover the lit heart.
          const fromHeart = Math.hypot(out.x - SCENE_CENTER, out.y - centerY);
          out.alpha = smooth((fromHeart - 38) / 6);
        }
      },
    });
  }
  return fillCloud(dots, makeSkyDot);
}

/* Reads a picture's colours once, so its dots can stand exactly where the real thing stands. */
export function makePictureCloud(
  image: HTMLImageElement,
  layer: LayerName,
  columns: number,
  rows: number,
): Cloud {
  const samples = 6;
  const canvas = document.createElement("canvas");
  canvas.width = columns * samples;
  canvas.height = rows * samples;
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const cells: { dot: Dot; priority: number }[] = [];

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const sum = [0, 0, 0];
      let coverage = 0;
      let weightTotal = 0;
      for (let sampleY = 0; sampleY < samples; sampleY++) {
        for (let sampleX = 0; sampleX < samples; sampleX++) {
          const at = ((row * samples + sampleY) * canvas.width + column * samples + sampleX) * 4;
          const opacity = pixels[at + 3] / 255;
          const brightness = pixels[at] + pixels[at + 1] + pixels[at + 2];
          // Pixels that stand out count for more, or thin text would vanish into the page around it.
          const contrast = palette.isLight ? 3 * 255 - brightness : brightness;
          const weight = (1 + contrast / 60) * opacity;
          sum[0] += pixels[at] * weight;
          sum[1] += pixels[at + 1] * weight;
          sum[2] += pixels[at + 2] * weight;
          coverage += opacity;
          weightTotal += weight;
        }
      }
      if (coverage <= samples * samples * 0.25) continue;
      const color = sum.map(function strengthen(channel, index) {
        const average = channel / weightTotal;
        if (palette.isLight) return average * [0.77, 0.765, 0.74][index];
        return Math.min(255, average * 1.25 + (index === 0 ? 14 : 16));
      }) as Color;
      cells.push({
        priority: palette.isLight ? weightTotal : sum[0] + sum[1] + sum[2],
        dot: {
          x: (column + 0.5) / columns,
          y: (row + 0.5) / rows,
          size: 1,
          color,
          alpha: 1,
          layer,
        },
      });
    }
  }

  if (cells.length > DOT_COUNT) cells.sort((a, b) => b.priority - a.priority);
  return fillCloud(
    cells.map((cell) => cell.dot),
    makeSkyDot,
    1 / columns,
  );
}
