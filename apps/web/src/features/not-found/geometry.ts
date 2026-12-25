import {
  circleRing,
  cylinder,
  depthOf,
  lineOnTop,
  onTop,
  pointsAt,
  radialTicks,
  ring,
  sideArc,
  slabOf,
  knurl,
  topMatrix,
  planOutline,
  insetPlan,
  type Plan,
  type SolidPaths,
  type Point3,
} from "@/components/iso/iso-kit";
import * as G from "@/components/iso/lathe.mjs";
import { arms } from "@/features/not-found/orrery";
import { footZ, P, plinthR, sunR, sunZ } from "@/features/not-found/view";

export const barHeight = 4;
export const barHalf = 3.4;
export const hubR = 9;
export const spacerR = 6;
export const levelHeight = 13;
export const topZ = arms[0].height + levelHeight;

const postR = 1.4;
const bossR = 2.7;
const bossH = 1.2;
const postFrom = barHeight + bossH;
const socketR = 5.2;
const socketH = 5;
const studH = 6;
const ghostR = 8;

const up: Point3 = [0, 0, 1];
function frameAt(z: number, x = 0, y = 0) {
  return G.frameOf([x, y, z], up, [1, 0, 0], [0, 1, 0]);
}

function byDepth(points: [number, number][]) {
  return [...points].sort(function nearerLast(a, b) {
    return depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P);
  });
}

function around(radius: number, count: number, phase = 0): [number, number][] {
  return Array.from({ length: count }, function place(_, index) {
    const angle = phase + (index / count) * Math.PI * 2;
    return [Math.cos(angle) * radius, Math.sin(angle) * radius];
  });
}

const ticks = radialTicks(0, 0, 119.7, 120, 10, 0, [2.2, 4.4], P);
const ledgeZ = -4;
const ledge = around(124, 8, Math.PI / 8);
const padBolts = around(38, 6);
const gearBolts = around(17, 6, Math.PI / 6);
const flangeBolts = around(31, 4, Math.PI / 4);
const label: Plan = { x: 46, y: 55, w: 36, d: 16, r: 2 };
const labelZ = 0.8;
const knobLeft: [number, number] = [-36, 90];
export const knobRight: [number, number] = [90, -36];
export const knobTop = 6;

function knobArt([x, y]: [number, number]) {
  return {
    washer: cylinder(x, y, 7.4, 0, 1, P, 28),
    body: cylinder(x, y, 5.4, 1, knobTop - 1, P, 28, 0.5),
    knurl: knurl(x, y, 5.4, 1, knobTop, 26, P, 0.3),
    seam: sideArc(x, y, 5.4, 2.4, P, 20),
  };
}

export const baseArt = {
  halo: cylinder(0, 0, plinthR, footZ, 18, P, 96).fill,
  feet: byDepth(around(96, 4, Math.PI / 4)).map(function foot([x, y]) {
    return [cylinder(x, y, 8, footZ, 1.6, P, 28), cylinder(x, y, 6, footZ + 1.6, 3.4, P, 28)];
  }),
  lower: cylinder(0, 0, plinthR, -14, 10, P, 96, 1.2),
  ledgeRings: ledge.map(([x, y]) => ring(x, y, 1.9, ledgeZ, P, 14)).join(""),
  ledgeScrews: pointsAt(
    ledge.map(([x, y]): Point3 => [x, y, ledgeZ]),
    P,
  ),
  upper: cylinder(0, 0, 120, ledgeZ, 4, P, 96, 0.6),
  ticksMinor: ticks.minor,
  ticksMajor: ticks.major,
  tracks: arms.map((arm) => ring(0, 0, arm.radius, 0, P, 96)).join(""),
  pad: cylinder(0, 0, 44, 0, 1.6, P, 64, 0.6),
  padRings: padBolts.map(([x, y]) => ring(x, y, 1.9, 1.6, P, 14)).join(""),
  padScrews: pointsAt(
    padBolts.map(([x, y]): Point3 => [x, y, 1.6]),
    P,
  ),
  plate: slabOf(label, 0, labelZ, P, 4, 0.3),
  plateInner: planOutline(insetPlan(label, 1.6), labelZ, P, 4),
  plateScrews: pointsAt(
    [
      [label.x + 3.6, label.y + label.d / 2, labelZ],
      [label.x + label.w - 3.6, label.y + label.d / 2, labelZ],
    ],
    P,
  ),
  plateText: topMatrix([label.x + label.w / 2, label.y + label.d / 2 + 2.6], labelZ, P),
  knobLeft: knobArt(knobLeft),
  knobLeftPointer: lineOnTop(knobLeft, [knobLeft[0] + 4.4, knobLeft[1]], knobTop, P),
  knobRight: knobArt(knobRight),
};

const gearZ = 1.6;
const gearBodyZ = gearZ + 4;
const gearTop = gearBodyZ + 17;
const capTop = gearTop + 5;
const neckTop = arms[arms.length - 1].height;

export const gearArt = {
  flange: cylinder(0, 0, 34, gearZ, 4, P, 72, 0.6),
  flangeRings: flangeBolts.map(([x, y]) => ring(x, y, 1.9, gearBodyZ, P, 14)).join(""),
  flangeScrews: pointsAt(
    flangeBolts.map(([x, y]): Point3 => [x, y, gearBodyZ]),
    P,
  ),
  body: cylinder(0, 0, 28, gearBodyZ, 17, P, 72, 0.8),
  knurl: knurl(0, 0, 28, gearBodyZ + 5, gearBodyZ + 12, 72, P, 0),
  seamLow: sideArc(0, 0, 28, gearBodyZ + 5, P, 40),
  seamHigh: sideArc(0, 0, 28, gearBodyZ + 12, P, 40),
  cap: cylinder(0, 0, 22, gearTop, 5, P, 56, 0.6),
  capRings: gearBolts.map(([x, y]) => ring(x, y, 1.7, capTop, P, 14)).join(""),
  capScrews: pointsAt(
    gearBolts.map(([x, y]): Point3 => [x, y, capTop]),
    P,
  ),
  neck: cylinder(0, 0, 8.4, capTop, neckTop - capTop, P, 32),
  neckSeam: sideArc(0, 0, 8.4, capTop + 6, P, 24),
};

export function levelArt(index: number) {
  const F = frameAt(arms[index].height);
  return {
    body: G.solidOf(
      [
        [0, hubR],
        [4, hubR],
        [4, spacerR],
        [levelHeight, spacerR],
      ],
      F,
      P,
      { bevel: 0.4 },
    ),
    ribs: G.ribsOf(F, 0, 4, hubR, 36, P, { seams: true }) as string,
    seam: G.arcOf(F, 8.6, spacerR, P) as string,
  };
}

export const levelArts = arms.map((_, index) => levelArt(index));

const sunFrame = frameAt(sunZ);
const neckBottom = topZ;
const neckR = 3.4;
const neckLength = sunZ - Math.sqrt(sunR ** 2 - neckR ** 2) - neckBottom;

export const sunArt = {
  neck: G.solidOf(
    [
      [0, neckR],
      [neckLength, neckR],
    ],
    frameAt(neckBottom),
    P,
  ),
  neckSeam: G.arcOf(frameAt(neckBottom), 4, neckR, P) as string,
  ball: G.sphereOf([0, 0, sunZ], sunR, P) as SolidPaths,
  equator: G.arcOf(sunFrame, 0, sunR, P, { slope: 0 }) as string,
  glow: { centre: pointsAt([[0, 0, sunZ]], P)[0], radius: sunR * P.scale },
};

export function tipArt(index: number) {
  const { height, planet } = arms[index];
  const bossTop = height + postFrom;
  const boss = cylinder(0, 0, bossR, height + barHeight, bossH, P, 20, 0.2);
  if (planet !== null) {
    const centre = height + postFrom + 15 + planet;
    const postTop = centre - Math.sqrt(planet ** 2 - postR ** 2);
    return {
      kind: "planet" as const,
      boss,
      collar: cylinder(0, 0, 2.3, bossTop + 3, 1.2, P, 16),
      post: cylinder(0, 0, postR, bossTop, postTop - bossTop, P, 12),
      ball: G.sphereOf([0, 0, centre], planet, P) as SolidPaths,
      glow: { centre: pointsAt([[0, 0, centre]], P)[0], radius: planet * P.scale },
      belt: planet >= 7 ? (G.arcOf(frameAt(centre), 0, planet, P, { slope: 0 }) as string) : "",
      shadow: onTop(circleRing(0, 0, planet * 1.1, 28), 0, P, true),
    };
  }
  const socketBottom = bossTop + 11;
  const socketTop = socketBottom + socketH;
  const studTop = socketTop + studH;
  const ghostCentre: Point3 = [0, 0, studTop + ghostR + 2.5];
  return {
    kind: "socket" as const,
    boss,
    collar: cylinder(0, 0, 2.3, bossTop + 3, 1.2, P, 16),
    post: cylinder(0, 0, postR, bossTop, socketBottom - bossTop, P, 12),
    socket: cylinder(0, 0, socketR, socketBottom, socketH, P, 32, 0.5),
    socketSeam: sideArc(0, 0, socketR, socketBottom + 1.6, P, 20),
    recess: onTop(circleRing(0, 0, 3.7, 28), socketTop, P, true),
    stud: cylinder(0, 0, 1.1, socketTop, studH, P, 12),
    ghost: { centre: pointsAt([ghostCentre], P)[0], radius: ghostR * P.scale },
    shadow: onTop(circleRing(0, 0, socketR * 1.1, 24), 0, P, true),
  };
}

export const tipArts = arms.map((_, index) => tipArt(index));
