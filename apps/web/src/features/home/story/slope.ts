import { type Cloud, type Dot, type View, fillCloud, litBall, palette, rgb } from "./dots";
import { mix, random, smooth } from "./math";

const lineCount = 44;
const lineDotGap = 3.2;
const fullStarSize = 27;

const adultShape = [
  "###",
  "###",
  "",
  "#####",
  "#####",
  "#####",
  ".###.",
  ".#.#.",
  ".#.#.",
  ".#.#.",
  ".#.#.",
];
const childShape = ["##", "##", "", "####", "####", ".##.", ".##."];

/** Where the three groups stand, as shares of the stage width. The last one is under the star. */
export function groupSpots(isWide: boolean) {
  return isWide ? [0.235, 0.5, 0.84] : [0.14, 0.46, 0.8];
}

/** The height of the slope at a share of the width, as a share of the stage height. */
export function slopeHeight(across: number, isWide: boolean) {
  return isWide ? 0.87 - 0.67 * across ** 2.1 : 0.6 - 0.4 * across ** 1.9;
}

export function starHeight(isWide: boolean) {
  const [, , starSpot] = groupSpots(isWide);
  return slopeHeight(starSpot, isWide) - (isWide ? 0.275 : 0.2);
}

export function starBlockPx(isWide: boolean) {
  return isWide ? 5.6 : 3.4;
}

export function personBlockPx(isWide: boolean) {
  return isWide ? 4 : 3;
}

/** The climber walks this part of the slope while the reader scrolls through the stop. */
export function climberSpot(climb: number, isWide: boolean) {
  return isWide ? mix(0.58, 0.73, climb) : mix(0.56, 0.69, climb);
}

function lineHeight(across: number, line: number, isWide: boolean) {
  return slopeHeight(across, isWide) + line ** 1.32 * (0.0022 + 0.0046 * across);
}

function lineAlpha(line: number) {
  return line < 2 ? 0.85 : 0.62 * (1 - line / lineCount) ** 1.5;
}

/** The lines fade before the edge on wide screens, and before the text on phones. */
function edgeFade(across: number, down: number, isWide: boolean) {
  if (isWide) return 1 - smooth((across - 0.86) / 0.14) * 0.8;
  return down > 0.74 ? 0 : 1 - smooth((down - 0.5) / 0.24);
}

function sceneX(across: number, view: View) {
  return across * 2 * view.halfWidth - view.offsetX;
}

function makeGroup(rows: string[], spot: number, shift: number): Dot[] {
  return rows.flatMap(function toRowDots(row, rowIndex) {
    return [...row].flatMap(function toDot(cell, columnIndex): Dot[] {
      if (cell !== "#") return [];
      return [
        {
          x: 0,
          y: 0,
          size: 1,
          color: palette.ink,
          alpha: 1,
          place(out, _time, view) {
            const block = personBlockPx(view.isWide) / view.zoom;
            const x = sceneX(groupSpots(view.isWide)[spot], view) + shift * block;
            const across = (x + view.offsetX) / (2 * view.halfWidth);
            out.x = x + (columnIndex - row.length / 2) * block;
            out.y =
              slopeHeight(across, view.isWide) * view.height - (rows.length - rowIndex) * block;
            out.size = block * 0.8;
          },
        },
      ];
    });
  });
}

function makeWavingArm(): Dot[] {
  return [0, 1, 2].map(function toDot(along) {
    return {
      x: 0,
      y: 0,
      size: 1,
      color: palette.ink,
      alpha: 1,
      place(out, time, view) {
        const block = personBlockPx(view.isWide) / view.zoom;
        const spot = groupSpots(view.isWide)[2];
        const swing = along > 0 && Math.sin(time * 7) > 0 ? along - 1 : 0;
        out.x = sceneX(spot, view) + (3 + swing) * block;
        out.y = slopeHeight(spot, view.isWide) * view.height - (7.6 + along) * block;
        out.size = block * 0.8;
      },
    };
  });
}

function makeStar(): Dot[] {
  const dither = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const center = (fullStarSize - 1) / 2;
  const dots: Dot[] = [];
  for (let row = 0; row < fullStarSize; row++) {
    for (let column = 0; column < fullStarSize; column++) {
      const x = (column - center) / center;
      const y = (row - center) / center;
      const inside = 1.12 - (Math.abs(x) ** 0.55 + Math.abs(y) ** 0.55);
      if (inside * 2.6 <= (dither[(row % 4) * 4 + (column % 4)] + 0.5) / 16) continue;
      const reach = Math.hypot(column - center, row - center);
      dots.push({
        x: 0,
        y: 0,
        size: 1,
        color: litBall(x * 1.15, y * 1.15, 0.6),
        alpha: 1,
        place(out, time, view) {
          const block = starBlockPx(view.isWide) / view.zoom;
          out.x = sceneX(groupSpots(view.isWide)[2], view) + (column - center - 0.4) * block;
          out.y = starHeight(view.isWide) * view.height + (row - center) * block;
          out.size = block * 0.8;
          if (!palette.isLight) out.alpha = 0.86 + 0.14 * Math.sin(time * 2.2 - reach * 0.45);
        },
      });
    }
  }
  return dots;
}

/** The other dots land exactly on the dotted lines of the slope. */
function makeLineDot(): Dot {
  const start = random();
  const line = Math.floor(lineCount * random() ** 2);
  return {
    x: 0,
    y: 0,
    size: 1.3,
    color: palette.line,
    alpha: lineAlpha(line) * 1.25,
    place(out, _time, view) {
      const column = Math.round((start * view.widthPx) / lineDotGap);
      const across = (column * lineDotGap + (line % 2) * 1.6) / view.widthPx;
      const down = lineHeight(across, line, view.isWide);
      out.x = sceneX(across, view);
      out.y = down * view.height;
      out.alpha *= edgeFade(across, down, view.isWide);
      out.size = 1.3 / view.zoom;
    },
  };
}

export function makeSlopeCloud(): Cloud {
  return fillCloud(
    [
      ...makeStar(),
      ...makeGroup(adultShape, 0, -3),
      ...makeGroup(childShape, 0, 4),
      ...makeGroup(adultShape, 1, -4),
      ...makeGroup(adultShape, 1, 3.5),
      ...makeGroup(adultShape, 2, 0),
      ...makeWavingArm(),
    ],
    makeLineDot,
  );
}

/** The dotted lines do not move, so they are painted once for each stage size. */
export function paintSlope(view: View) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(view.widthPx * view.pixelRatio);
  canvas.height = Math.round(view.heightPx * view.pixelRatio);
  const context = canvas.getContext("2d")!;
  const size = Math.max(1, Math.round(1.3 * view.pixelRatio));
  context.fillStyle = rgb(palette.line);

  for (let line = 0; line < lineCount; line++) {
    for (let column = 0; column < view.widthPx; column += lineDotGap) {
      const x = column + (line % 2) * 1.6;
      const across = x / view.widthPx;
      const down = lineHeight(across, line, view.isWide);
      const fade = edgeFade(across, down, view.isWide);
      if (down > 1 || fade < 0.01) continue;
      context.globalAlpha = lineAlpha(line) * fade;
      context.fillRect(
        Math.round(x * view.pixelRatio),
        Math.round(down * view.heightPx * view.pixelRatio),
        size,
        size,
      );
    }
  }
  return canvas;
}

export function drawClimber(
  context: CanvasRenderingContext2D,
  view: View,
  climb: number,
  alpha: number,
) {
  const block = personBlockPx(view.isWide);
  const across = climberSpot(climb, view.isWide);
  const x = across * view.widthPx;
  const y = slopeHeight(across, view.isWide) * view.heightPx;
  const stride = across * 170;
  const size = Math.max(1, Math.round(block * 0.8 * view.pixelRatio));

  function drawBlock(column: number, row: number) {
    context.fillRect(
      Math.round((x + (column - 2.5) * block) * view.pixelRatio),
      Math.round((y - (adultShape.length - row) * block) * view.pixelRatio),
      size,
      size,
    );
  }

  context.fillStyle = rgb(palette.ink);
  context.globalAlpha = alpha;
  adultShape.slice(0, 7).forEach(function drawRow(row, rowIndex) {
    [...row].forEach(function drawCell(cell, columnIndex) {
      if (cell === "#") drawBlock(columnIndex + (5 - row.length) / 2, rowIndex);
    });
  });
  [1, 3].forEach(function drawLeg(hipColumn, side) {
    const phase = stride + side * Math.PI;
    const legLength = Math.cos(phase) > 0.3 ? 3 : 4;
    for (let row = 0; row < legLength; row++) {
      drawBlock(hipColumn + Math.round((Math.sin(phase) * row) / 3), 7 + row);
    }
  });
}
