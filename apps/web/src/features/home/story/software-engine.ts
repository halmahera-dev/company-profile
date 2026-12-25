import { clamp } from "./math";

type Point = [number, number];

/** The numbers that scripts/build-software-engine.mjs writes next to the drawing. */
export interface EngineData {
  up: number;
  mid: number;
  spread: number;
  z: number[];
  hs: number[];
  hMid: number[];
  posts: Point[];
  slot: Point;
  right: Point;
  arms: string[];
  marks: string[];
  taps: string[];
  vw: number;
  vh: number;
}

function easeOut(share: number) {
  return 1 - (1 - clamp(share, 0, 1)) ** 3;
}

export interface EngineText {
  label: string;
  /** From the bottom to the top. */
  floors: { name: string; detail: string }[];
}

export function writeEngineText(svg: SVGSVGElement, { label, floors }: EngineText) {
  svg.setAttribute("aria-label", label);
  const names = svg.querySelectorAll(".e-name");
  const details = svg.querySelectorAll(".e-say");
  floors.forEach(function writeFloor(floor, index) {
    names[index].textContent = floor.name;
    details[index].textContent = floor.detail;
  });
}

/** Returns a function that poses the drawing. opened runs from 0 (one block) to 1 (five floors). */
export function createEnginePoser(svg: SVGSVGElement, data: EngineData) {
  function part(name: string) {
    return svg.querySelector<SVGElement>(`[data-e="${name}"]`)!;
  }
  const modules = [...svg.querySelectorAll("[data-m]")];
  const rods = [...svg.querySelectorAll("[data-rods]")].map((group) => [...group.children]);
  const labels = [...svg.querySelectorAll("[data-l]")];
  const boxes = [0, 1, 2, 3, 4].map((index) => part(`box${index}`));
  const arm = part("arm");
  const mark = part("mark");
  const tap = part("tap");
  const pulse = part("pulse");
  const cacheHit = part("hit");
  let shownArm = -1;

  /** The outer floors leave first, so it opens like a hand. */
  function poseModules(opened: number) {
    const floors = data.z.map(function toHeight(height, index) {
      const fromMiddle = index - data.mid;
      const delay = (2 - Math.abs(fromMiddle)) * 0.08;
      return height + data.spread * fromMiddle * easeOut(opened * 1.25 - delay);
    });
    modules.forEach(function moveModule(module, index) {
      module.setAttribute("transform", `translate(0 ${(-floors[index] * data.up).toFixed(1)})`);
    });
    rods.forEach(function stretchRods(group, index) {
      const bottom = floors[index] + data.hs[index];
      const top = floors[index + 1];
      group.forEach(function drawRod(rod, postIndex) {
        const [x, y] = data.posts[postIndex];
        const isHidden = top - bottom < 0.3;
        const from = (y - bottom * data.up).toFixed(1);
        const to = (y - top * data.up).toFixed(1);
        rod.setAttribute("d", isHidden ? "" : `M${x.toFixed(1)} ${from}V${to}`);
      });
    });
    labels.forEach(function showLabel(label, index) {
      const shown = easeOut((opened - 0.35 - (4 - index) * 0.07) / 0.3);
      const x = ((1 - shown) * -10).toFixed(1);
      label.setAttribute("transform", `translate(${x} ${(-floors[index] * data.up).toFixed(1)})`);
      label.setAttribute("opacity", shown.toFixed(2));
    });
    return floors;
  }

  function runMachine(time: number) {
    mark.setAttribute("d", data.marks[Math.floor(time * 16) % data.marks.length]);
    const armPose = Math.round((Math.sin(time * 1.3) * 0.5 + 0.5) * (data.arms.length - 1));
    if (armPose !== shownArm) {
      arm.innerHTML = data.arms[armPose];
      shownArm = armPose;
    }
    const belt = (time * 0.28) % 1;
    boxes.forEach(function moveBox(box, index) {
      const x = (data.slot[0] * belt).toFixed(1);
      const y = (data.slot[1] * belt).toFixed(1);
      box.setAttribute("transform", `translate(${x} ${y})`);
      const opacity = index === 0 ? belt : index === 4 ? 1 - belt : 1;
      box.setAttribute("opacity", opacity.toFixed(2));
    });
  }

  /** A request goes down from the screen. Every second one is answered by the cache and turns back early. */
  function sendRequest(opened: number, time: number, floors: number[]) {
    const seconds = 3.2;
    const cycle = (time % seconds) / seconds;
    const isAnsweredByCache = Math.floor(time / seconds) % 2 === 1;
    const lowestFloor = isAnsweredByCache ? 2 : 0;
    let depth = 1;
    if (cycle < 0.45) depth = cycle / 0.45;
    if (cycle > 0.55) depth = 1 - (cycle - 0.55) / 0.45;
    const eased = depth * depth * (3 - 2 * depth);
    const level = 4 - (4 - lowestFloor) * eased;
    const floor = Math.min(3, Math.floor(level));
    const between = level - floor;
    const from = (floors[floor] + data.hMid[floor]) * (1 - between);
    const to = (floors[floor + 1] + data.hMid[floor + 1]) * between;
    const visible = clamp((opened - 0.5) * 4, 0, 1) * Math.min(1, cycle * 12, (1 - cycle) * 12);
    pulse.setAttribute("cx", data.right[0].toFixed(1));
    pulse.setAttribute("cy", (data.right[1] - (from + to) * data.up).toFixed(1));
    pulse.setAttribute("opacity", visible.toFixed(2));

    const bounce = isAnsweredByCache ? Math.max(0, 1 - Math.abs(cycle - 0.5) * 6) : 0;
    cacheHit.setAttribute("transform", `translate(0 ${(-7 * bounce * data.up).toFixed(1)})`);

    const ripple = Math.floor(cycle * 40);
    const isTapped = ripple < data.taps.length;
    tap.setAttribute("d", isTapped ? data.taps[ripple] : "");
    tap.setAttribute("opacity", isTapped ? (1 - ripple / data.taps.length).toFixed(2) : "0");
  }

  return function pose(opened: number, time: number) {
    const floors = poseModules(opened);
    runMachine(time);
    sendRequest(opened, time, floors);
  };
}
