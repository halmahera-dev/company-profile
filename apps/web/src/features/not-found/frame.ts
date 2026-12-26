import {
  depthOf,
  dotsSvg,
  extrude,
  lineOnTop,
  lineSvg,
  pointsAt,
  solidSvg,
  translateAlong,
  type Plane,
  type Point3,
} from "@/components/iso/iso-kit";
import {
  barHalf,
  barHeight,
  hubR,
  knobRight,
  knobTop,
  levelHeight,
} from "@/features/not-found/geometry";
import { arms, angleOf } from "@/features/not-found/orrery";
import { P, sunZ } from "@/features/not-found/view";

const root = Math.sqrt(hubR ** 2 - barHalf ** 2);
const endSteps = 8;
const hubScrewR = 7.5;

function barRing(radius: number, angle: number): Plane[] {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  function turn(along: number, across: number): Plane {
    return [along * cos - across * sin, along * sin + across * cos];
  }
  const ring = [turn(root, -barHalf), turn(radius, -barHalf)];
  for (let step = 1; step < endSteps; step++) {
    const sweep = -Math.PI / 2 + (Math.PI * step) / endSteps;
    ring.push(turn(radius + barHalf * Math.cos(sweep), barHalf * Math.sin(sweep)));
  }
  ring.push(turn(radius, barHalf), turn(root, barHalf));
  return ring;
}

export function barSvg(index: number, angle: number) {
  const { radius, height } = arms[index];
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const top = height + barHeight;
  const screws: Point3[] = [hubScrewR, root + 6, radius - 6].map(function onBar(along): Point3 {
    return [along * cos, along * sin, top];
  });
  const paths = extrude(barRing(radius, angle), height, barHeight, P, { bevel: 0.5 });
  return (
    solidSvg(paths, { tone: "mid" }) + dotsSvg(pointsAt(screws, P), { size: 0.45, tone: "mid" })
  );
}

export function tipPosition(index: number, angle: number): Point3 {
  const { radius } = arms[index];
  return [Math.cos(angle) * radius, Math.sin(angle) * radius, 0];
}

export function shiftTo(index: number, angle: number) {
  return translateAlong(P, tipPosition(index, angle));
}

export function barKey(index: number, angle: number) {
  const { radius, height } = arms[index];
  const middle = (root + radius) / 2;
  return depthOf([Math.cos(angle) * middle, Math.sin(angle) * middle, height + barHeight / 2], P);
}

export function tipKey(index: number, angle: number) {
  const [x, y] = tipPosition(index, angle);
  return depthOf([x, y, arms[index].height + 12], P);
}

export const levelKeys = arms.map((arm) => depthOf([0, 0, arm.height + levelHeight / 2], P));
export const sunKey = depthOf([0, 0, sunZ], P);

export function knobPointerSvg(angle: number) {
  const [x, y] = knobRight;
  const tip: Plane = [x + Math.cos(angle) * 4.4, y + Math.sin(angle) * 4.4];
  return lineSvg(lineOnTop(knobRight, tip, knobTop, P), { tone: "hi", free: true });
}

export function itemsAt(clock: number) {
  const items = arms.flatMap(function armItems(_, index) {
    const angle = angleOf(index, clock);
    return [
      { id: `bar-${index}`, key: barKey(index, angle) },
      { id: `tip-${index}`, key: tipKey(index, angle) },
    ];
  });
  arms.forEach(function levelItem(_, index) {
    items.push({ id: `level-${index}`, key: levelKeys[index] });
  });
  items.push({ id: "sun", key: sunKey });
  return items.sort(function nearerLast(a, b) {
    return a.key - b.key;
  });
}
