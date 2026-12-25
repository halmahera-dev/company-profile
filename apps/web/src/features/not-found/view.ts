import { fitProjection, type Point3 } from "@/components/iso/iso-kit";
import { arms } from "@/features/not-found/orrery";

export const width = 560;
export const height = 500;

export const plinthR = 128;
export const footZ = -19;
export const sunZ = 130;
export const sunR = 12;

function ringPoints(radius: number, z: number): Point3[] {
  return Array.from({ length: 24 }, function onRing(_, index) {
    const angle = (index / 24) * Math.PI * 2;
    return [Math.cos(angle) * radius, Math.sin(angle) * radius, z];
  });
}

const reach = arms[arms.length - 1].radius + 12;

export const P = fitProjection(
  [...ringPoints(plinthR, footZ), ...ringPoints(reach, 90), [0, 0, sunZ + sunR + 2]],
  width,
  height,
  { pad: 26, azimuth: 45, elevation: 32 },
);
