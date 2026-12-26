import { rampColor, rgb, type View } from "./dots";
import { smooth } from "./math";

interface LightGround {
  pitch: number;
  /** One column of blocks always stands here, so the ground does not slide under the chosen person. */
  focusX: number;
  alpha: number;
  edgeAt: (x: number) => number;
}

/** Thin or see-through colour looks weak on white, so the ground is solid blocks that shrink with depth. */
export function drawLightGround(
  context: CanvasRenderingContext2D,
  view: View,
  ground: LightGround,
) {
  const { widthPx, heightPx, pixelRatio } = view;
  const { pitch, focusX, alpha, edgeAt } = ground;
  const depthPx = 176;
  const rows = depthPx / pitch;
  const firstColumn = -Math.ceil(focusX / pitch) - 1;
  context.globalAlpha = alpha;

  for (let column = firstColumn; focusX + column * pitch < widthPx + pitch; column++) {
    const x = focusX + column * pitch;
    const edge = edgeAt(x);
    context.fillStyle = rgb(rampColor(1 - smooth((0.6 - x / widthPx) / 0.62)));
    for (let row = 0; row < rows; row++) {
      const depth = Math.max(0, row - 1) / (rows - 1);
      const size = 0.886 * pitch * (1 - depth) ** 1.15;
      const top = edge + row * pitch + (pitch - size) / 2;
      if (size < 0.5 || top > heightPx) break;
      context.fillRect(
        (x - size / 2) * pixelRatio,
        top * pixelRatio,
        size * pixelRatio,
        size * pixelRatio,
      );
    }
  }
  context.globalAlpha = 1;
}

const halos = [
  { share: 0.08, shift: -0.26, size: 1.2, strength: 0.15 },
  { share: 1, shift: 0.26, size: 1.2, strength: 0.15 },
  { share: 0.72, shift: 0, size: 0.75, strength: 0.12 },
];

/** Each halo fades in many small steps on a bell curve, so it has no visible edge. */
export function drawLightGlow(
  context: CanvasRenderingContext2D,
  view: View,
  x: number,
  y: number,
  radius: number,
  alpha: number,
) {
  const steps = 24;
  const falloff = 4.5;
  const rim = Math.exp(-falloff);
  context.globalAlpha = alpha;

  for (const { share, shift, size, strength } of halos) {
    const centerX = (x + shift * radius) * view.pixelRatio;
    const centerY = (y + shift * radius) * view.pixelRatio;
    const reach = radius * size * view.pixelRatio;
    const color = rampColor(share).map(Math.round);
    const halo = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, reach);
    for (let step = 0; step <= steps; step++) {
      const distance = step / steps;
      const light = (Math.exp(-falloff * distance ** 2) - rim) / (1 - rim);
      halo.addColorStop(distance, `rgba(${color},${(strength * light).toFixed(4)})`);
    }
    context.fillStyle = halo;
    context.fillRect(centerX - reach, centerY - reach, 2 * reach, 2 * reach);
  }
  context.globalAlpha = 1;
}
