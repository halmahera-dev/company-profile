import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const tokenFile = "packages/ui/src/styles/globals.css";
/** Drawings from the iso kit have their own motion. */
const drawingFile = "apps/web/src/components/iso/iso.css";

/** A string can hold "/*", as in a Tailwind source glob, so strings are matched first. */
const stringOrComment = /"[^"]*"|'[^']*'|\/\*[\s\S]*?\*\//g;

const bans = [
  {
    pattern: /cubic-bezier\(/g,
    message: "Use var(--ease-out) or var(--ease-in-out).",
  },
  {
    pattern: /(?<=:hover[^{};]*\{[^{}]*)\b(transform|translate|scale|rotate|margin[\w-]*):/g,
    message: "Hover changes color only.",
  },
  {
    pattern: /animation-timeline:/g,
    message: "Nothing animates on scroll, except the home story.",
  },
  {
    pattern: /backdrop-filter:/g,
    message: "Only the sticky header has blur, and it uses the glass utility.",
  },
  {
    pattern: /font-weight:\s*(bold|[7-9]00)/g,
    message: "Text is never bold. Use 510 or 590.",
  },
];

function listStylesheets() {
  const tracked = execFileSync(
    "git",
    ["ls-files", "--cached", "--others", "--exclude-standard", "apps/*.css", "packages/*.css"],
    { encoding: "utf8" },
  );
  return tracked.split("\n").filter(Boolean);
}

function placeOf(file, css, index) {
  return `${file}:${css.slice(0, index).split("\n").length}`;
}

function findProblems(file) {
  const css = readFileSync(file, "utf8");
  const comments = [...css.matchAll(stringOrComment)]
    .filter((match) => match[0].startsWith("/*"))
    .map(({ index }) => `${placeOf(file, css, index)} CSS has no comments here. Use a clear name.`);

  const name = file.replaceAll("\\", "/");
  if (name.endsWith(tokenFile) || name.endsWith(drawingFile)) return comments;

  const banned = bans.flatMap(({ pattern, message }) =>
    [...css.matchAll(pattern)].map(({ index }) => `${placeOf(file, css, index)} ${message}`),
  );
  return [...comments, ...banned];
}

const files = process.argv.length > 2 ? process.argv.slice(2) : listStylesheets();
const problems = files.flatMap(findProblems);

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
