export function mix(from: number, to: number, share: number) {
  return from + (to - from) * share;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/* Eases both ends of a 0 to 1 range. */
export function smooth(share: number) {
  const k = clamp(share, 0, 1);
  return k * k * (3 - 2 * k);
}

/* A seeded generator, so the dots land in the same places on every visit. */
const FIRST_SEED = 7;
let seed = FIRST_SEED;

export function restartRandom() {
  seed = FIRST_SEED;
}

export function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}

export function randomSpread() {
  return Math.sqrt(-2 * Math.log(random() + 1e-9)) * Math.cos(Math.PI * 2 * random());
}
