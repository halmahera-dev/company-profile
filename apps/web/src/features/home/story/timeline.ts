import { clamp, mix } from "./math";

/* The story runs from -1 (the opening) through 0 (the headline) to 1, 2, 3, 4: one stop for each thing we do. */
const LAST_STOP = 4;

/* The story is this many screens tall. The stage is pinned while the reader scrolls through them. */
export const TRACK_SCREENS = 9.1;

/* How far from a stop the story still counts as resting there. */
export const REST_EDGE = 0.24;

interface Keyframe {
  progress: number;
  position: number;
}

/* Every stop rests while it can be read. The longer it has to say, the longer it rests. */
function buildKeyframes(): Keyframe[] {
  const restLengths = [0.3, 0.9, 1.5, 1.1, 0.6];
  const travelLength = 0.62;
  const openingEnd = 1.6;
  const keyframes: Keyframe[] = [
    { progress: 0, position: -1 },
    { progress: 0.18, position: -1 },
    { progress: openingEnd, position: 0 },
  ];

  let distance = openingEnd;
  restLengths.forEach(function addStop(restLength, stop) {
    const isLast = stop === LAST_STOP;
    distance += restLength;
    keyframes.push({ progress: distance, position: isLast ? stop + 0.2 : stop + REST_EDGE });
    if (isLast) return;
    distance += travelLength;
    keyframes.push({ progress: distance, position: stop + 1 - REST_EDGE });
  });

  return keyframes.map(function normalize(keyframe) {
    return { ...keyframe, progress: keyframe.progress / distance };
  });
}

const keyframes = buildKeyframes();

function interpolate(value: number, from: keyof Keyframe, to: keyof Keyframe) {
  const next = keyframes.findIndex((keyframe, index) => index > 0 && value <= keyframe[from]);
  const end = keyframes.at(next)!;
  const start = keyframes.at(next === -1 ? -2 : next - 1)!;
  const share = clamp((value - start[from]) / (end[from] - start[from]), 0, 1);
  return mix(start[to], end[to], share);
}

/* Scroll progress (0 to 1) to story position. */
export function positionAt(progress: number) {
  return interpolate(progress, "progress", "position");
}

/* How far down the track a link to a stop must land, in screens. Just past the stop, where it is settled. */
export function screensToStop(stop: number) {
  return interpolate(stop + 0.06, "position", "progress") * (TRACK_SCREENS - 1);
}
