import { existsSync, mkdirSync, readdirSync, symlinkSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(root, ".agents/skills");
/**
 * Claude Code reads skills from .claude/skills, and other agents read .agents/skills.
 * Git on Windows writes a committed link as a text file, so each install makes the missing links.
 */
const links = path.join(root, ".claude/skills");

mkdirSync(links, { recursive: true });
for (const name of readdirSync(source)) {
  const link = path.join(links, name);
  if (!existsSync(link)) symlinkSync(path.join(source, name), link, "junction");
}
