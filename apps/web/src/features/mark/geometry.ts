import { depthOf, iso, type Plane, type Point3, type SolidPaths } from "@/components/iso/iso-kit";
import * as G from "@/components/iso/lathe.mjs";

import {
  barH,
  letterH,
  letterW,
  N,
  onMark,
  P,
  planetR,
  ringBand,
  ringR,
  stemW,
  thick,
  U,
  up,
} from "./view";

const frame = G.frameOf([0, 0, 0], N, U, up);
const sideStart = -thick / 2;
const sideEnd = thick / 2;

function rect(x: number, y: number, w: number, h: number): Plane[] {
  return [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ];
}

function letter(x: number, y: number, w: number, h: number, at: Point3) {
  return {
    paths: G.prismOf(frame, rect(x, y, w, h), sideStart, sideEnd, P) as SolidPaths,
    depth: depthOf(at, P),
  };
}

const halfW = letterW / 2;
const halfH = letterH / 2;
const barW = letterW - stemW * 2;

export const letters = [
  letter(-halfW, -halfH, stemW, letterH, onMark(-halfW + stemW / 2, 0)),
  letter(-halfW + stemW, -barH / 2, barW, barH, onMark(0, 0)),
  letter(halfW - stemW, -halfH, stemW, letterH, onMark(halfW - stemW / 2, 0)),
].sort(function farFirst(a, b) {
  return a.depth - b.depth;
});

export const ring = G.ringBand(sideStart, sideEnd, ringR - ringBand, ringR + ringBand, frame, P, {
  hole: [sideEnd, ringR - ringBand],
}) as SolidPaths;

const planetAngle = Math.atan2(22.9, 16.1);

const planetRadius = ringR + ringBand * 0.35;

export const planet = G.sphereOf(
  onMark(Math.cos(planetAngle) * planetRadius, Math.sin(planetAngle) * planetRadius, thick * 0.12),
  planetR,
  P,
  { steps: 56 },
) as SolidPaths;

const du = depthOf(U, P);
const dv = depthOf(up, P);
const near = Math.atan2(dv, du);

function at(angle: number, radius: number) {
  return iso(onMark(Math.cos(angle) * radius, Math.sin(angle) * radius), P);
}

function nudge(
  point: [number, number],
  toward: [number, number],
  pixels: number,
): [number, number] {
  const dx = toward[0] - point[0];
  const dy = toward[1] - point[1];
  const length = Math.hypot(dx, dy) || 1;
  return [point[0] + (dx / length) * pixels, point[1] + (dy / length) * pixels];
}

const seamA = at(near + Math.PI / 2, 90);
const seamB = at(near - Math.PI / 2, 90);
const far = at(near + Math.PI, 90);
const close = at(near, 90);
const overlapA = nudge(seamA, far, 42);
const overlapB = nudge(seamB, far, 42);

export const nearClip = [
  overlapA,
  overlapB,
  nudge(overlapB, close, 900),
  nudge(overlapA, close, 900),
]
  .map(function place([x, y]) {
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  })
  .join(" ");
