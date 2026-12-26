import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const css = readFileSync(`${import.meta.dir}/globals.css`, "utf8");

function readTokens(selector) {
  const start = css.indexOf(`\n${selector} {`);
  const block = css.slice(start, css.indexOf("\n}", start));
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
  );
}

const shared = readTokens(":root,\n.dark");
const themes = {
  light: { ...readTokens(":root"), ...shared },
  dark: { ...readTokens(".dark"), ...shared },
};

function oklchToRgb([lightness, chroma, hue]) {
  const angle = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(angle);
  const b = chroma * Math.sin(angle);
  const long = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const medium = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const short = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
    -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
    -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
  ].map((channel) => {
    const light = Math.min(1, Math.max(0, channel));
    return light <= 0.0031308 ? 12.92 * light : 1.055 * light ** (1 / 2.4) - 0.055;
  });
}

/** Reads the four forms that the tokens use: var, color-mix with percent, oklch, and hex. */
function toRgb(value, tokens) {
  const name = value.match(/^var\(--([\w-]+)\)$/)?.[1];
  if (name) return toRgb(tokens[name], tokens);

  const mix = value.match(/^color-mix\(in srgb, (var\(.+?\)) ([\d.]+)%, (var\(.+?\))\)$/);
  if (mix) {
    const share = Number(mix[2]) / 100;
    const over = toRgb(mix[3], tokens);
    return toRgb(mix[1], tokens).map((part, index) => part * share + over[index] * (1 - share));
  }

  const oklch = value.match(/^oklch\(([\d.]+)% ([\d.]+) ([\d.]+)\)$/);
  if (oklch) return oklchToRgb([oklch[1] / 100, Number(oklch[2]), Number(oklch[3])]);

  if (!/^#[\da-f]{6}$/i.test(value)) throw new Error(`Cannot read the color "${value}"`);
  return [1, 3, 5].map((start) => parseInt(value.slice(start, start + 2), 16) / 255);
}

function luminance(rgb) {
  const [red, green, blue] = rgb.map((part) =>
    part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(text, surface, tokens) {
  const [light, dark] = [text, surface]
    .map((token) => luminance(toRgb(tokens[token], tokens)))
    .sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

/** WCAG AA asks 4.5 for small text. A pair with its own number is below that today, and must not get worse. */
const smallText = 4.5;
const pairs = [
  ["foreground", "background"],
  ["foreground", "card"],
  ["foreground", "popover"],
  ["foreground", "surface-raised"],
  ["primary-foreground", "primary"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["body", "background"],
  ["brand-text", "background"],
  ["destructive-text", "background"],
  ["success-text", "success-subtle"],
  ["warning-text", "warning-subtle"],
  ["destructive-text", "destructive-subtle"],
  ["brand-foreground", "brand", 3.7],
  ["faint-foreground", "background", 2.4],
];

for (const [theme, tokens] of Object.entries(themes)) {
  for (const [text, surface, lowest = smallText] of pairs) {
    test(`${theme}: ${text} is readable on ${surface}`, () => {
      expect(contrast(text, surface, tokens)).toBeGreaterThanOrEqual(lowest);
    });
  }
}
