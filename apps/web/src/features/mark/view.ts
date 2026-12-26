import { cameraOf, fitProjection, type Point3, type Projection } from "@/components/iso/iso-kit";

export const width = 640;
export const height = 640;

export const ringR = 28;
export const ringBand = 1.35;
export const thick = 4.2;
export const planetR = 3.5;
export const letterW = 22;
export const letterH = 28;
export const stemW = 5.5;
export const barH = 5.5;

const azimuth = 45;
const elevation = 30;
const yaw = (16 * Math.PI) / 180;
const tilt = (18 * Math.PI) / 180;

function cross(a: Point3, b: Point3): Point3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

function turn(axis: Point3, vec: Point3, angle: number): Point3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const dot = axis[0] * vec[0] + axis[1] * vec[1] + axis[2] * vec[2];
  const spun = cross(axis, vec);
  return [
    vec[0] * c + spun[0] * s + axis[0] * dot * (1 - c),
    vec[1] * c + spun[1] * s + axis[1] * dot * (1 - c),
    vec[2] * c + spun[2] * s + axis[2] * dot * (1 - c),
  ];
}

const aim: Projection = { origin: [0, 0], scale: 1, azimuth: azimuth, elevation: elevation };
const { sinA, cosA, sinE, cosE } = cameraOf(aim);
const view: Point3 = [cosA * cosE, sinA * cosE, sinE];
const right: Point3 = [sinA, -cosA, 0];
const up0: Point3 = [-cosA * sinE, -sinA * sinE, cosE];
const yawedRight = turn(up0, right, yaw);
const yawedView = turn(up0, view, yaw);

export const U = yawedRight;
export const N = turn(yawedRight, yawedView, tilt);
export const up = turn(yawedRight, up0, tilt);

export function onMark(x: number, y: number, s = 0): Point3 {
  return [
    N[0] * s + U[0] * x + up[0] * y,
    N[1] * s + U[1] * x + up[1] * y,
    N[2] * s + U[2] * x + up[2] * y,
  ];
}

function around(radius: number, s: number): Point3[] {
  return Array.from({ length: 12 }, function place(_, index) {
    const angle = (index / 12) * Math.PI * 2;
    return onMark(Math.cos(angle) * radius, Math.sin(angle) * radius, s);
  });
}

const reach = ringR + ringBand + planetR;

export const P = fitProjection(
  [
    ...around(reach, thick / 2),
    ...around(reach, -thick / 2),
    onMark(-letterW / 2, -letterH / 2, thick / 2),
    onMark(letterW / 2, letterH / 2, -thick / 2),
  ],
  width,
  height,
  { pad: 48, azimuth: azimuth, elevation: elevation },
);
