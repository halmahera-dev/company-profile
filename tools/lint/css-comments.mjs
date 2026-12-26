import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

/** A string can hold "/*", as in a Tailwind source glob, so strings are matched first. */
const stringOrComment = /"[^"]*"|'[^']*'|\/\*[\s\S]*?\*\//g;

function listStylesheets() {
  const tracked = execFileSync("git", ["ls-files", "apps/*.css", "packages/*.css"], {
    encoding: "utf8",
  });
  return tracked.split("\n").filter(Boolean);
}

function findComments(file) {
  const css = readFileSync(file, "utf8");
  return [...css.matchAll(stringOrComment)]
    .filter((match) => match[0].startsWith("/*"))
    .map((match) => `${file}:${css.slice(0, match.index).split("\n").length}`);
}

const files = process.argv.length > 2 ? process.argv.slice(2) : listStylesheets();
const places = files.flatMap(findComments);

if (places.length > 0) {
  console.error(
    `CSS has no comments here. Use a clear class name, or design.md.\n${places.join("\n")}`,
  );
  process.exit(1);
}
