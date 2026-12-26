import { spawn, spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";
import { parseArgs } from "node:util";
import { gzipSync } from "node:zlib";
import { chromium } from "playwright";

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    url: { type: "string" },
    update: { type: "boolean", default: false },
  },
});

const webFolder = path.resolve(import.meta.dirname, "..");
const pictureFolder = path.join(webFolder, ".verify");
const textFolder = path.join(webFolder, "text");
const screens = { phone: { width: 390, height: 844 }, desktop: { width: 1440, height: 900 } };
const narrowestWidth = 320;
const storyStops = ["design", "software", "business", "intelligence"];
const scriptBudgetKb = 292;

const problems = [];

function report(route, problem) {
  problems.push(`${route}: ${problem}`);
}

function runNext(...args) {
  return ["node", [path.join(webFolder, "node_modules/next/dist/bin/next"), ...args]];
}

/** Two runs at the same time must not read the site of each other. */
async function findFreePort() {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  await new Promise((resolve) => server.close(resolve));
  return port;
}

async function startSite(port) {
  const build = spawnSync(...runNext("build"), { cwd: webFolder, stdio: "inherit" });
  if (build.status !== 0) process.exit(1);
  return spawn(...runNext("start", "--port", String(port)), { cwd: webFolder });
}

async function waitForSite(url) {
  for (let attempt = 0; attempt < 60; attempt++) {
    const response = await fetch(new URL("/robots.txt", url)).catch(() => undefined);
    if (response?.ok) return;
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  throw new Error(`${url} did not answer`);
}

async function readRoutes(url) {
  const sitemap = await (await fetch(new URL("/sitemap.xml", url))).text();
  return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, link]) => new URL(link).pathname);
}

/** The visible text of a page, one block on each line, with the text for screen readers. */
function readPageText() {
  const blocks = "p,h1,h2,h3,h4,li,dt,dd,a,button,div,section,ul,ol,nav,text,article,aside,output";
  const lines = [
    `title: ${document.title}`,
    `description: ${document.querySelector("meta[name=description]")?.content}`,
  ];

  function addLine(text) {
    const line = text.replace(/\s+/g, " ").trim();
    if (line) lines.push(line);
  }

  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) addLine(node.textContent);
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches("script,style,noscript")) return;
    for (const name of ["aria-label", "alt"]) {
      if (node.getAttribute(name)) lines.push(`${name}: ${node.getAttribute(name)}`);
    }
    if (node.querySelector(`${blocks},[aria-label],[alt]`)) node.childNodes.forEach(visit);
    else addLine(node.textContent);
  }

  visit(document.body);
  return `${lines.join("\n")}\n`;
}

/** Git Bash changes "/mark" into a Windows path, so "mark" works too. */
function toRoute(name) {
  return name.startsWith("/") ? name : `/${name}`;
}

function localeOf(route) {
  return /^\/id(\/|$)/.test(route) ? "id" : "en";
}

function isHome(route) {
  return route === "/" || route === "/id";
}

function fileNameOf(route) {
  const name = route.replace(/^\/id(?=\/|$)/, "").slice(1);
  return name === "" ? "home" : name.replaceAll("/", "-");
}

async function checkHtml(browser, url, route) {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: screens.desktop,
  });
  const page = await context.newPage();
  const response = await page.goto(new URL(route, url).href);
  if (response.status() !== 200) report(route, `status is ${response.status()}`);

  const head = await page.evaluate(() => ({
    language: document.documentElement.lang,
    headings: document.querySelectorAll("h1").length,
    canonical: document.querySelector("link[rel=canonical]")?.href,
    shareImage: document.querySelector("meta[property='og:image']")?.content,
    robots: document.querySelector("meta[name=robots]")?.content,
    languages: Object.fromEntries(
      [...document.querySelectorAll("link[rel=alternate][hreflang]")].map((link) => [
        link.hreflang,
        new URL(link.href).pathname,
      ]),
    ),
  }));
  if (head.language !== localeOf(route)) report(route, `lang is "${head.language}"`);
  if (head.headings !== 1) report(route, `the page has ${head.headings} h1 headings`);
  if (!head.canonical || new URL(head.canonical).pathname !== route) {
    report(route, `canonical is ${head.canonical}`);
  }
  if (head.robots?.includes("noindex")) report(route, "search engines skip the page");
  checkLanguages(route, head.languages);

  await checkFile(url, new URL(head.shareImage ?? "/no-share-image", url).pathname);

  const text = await page.evaluate(readPageText);
  await checkText(route, text);
  if (localeOf(route) === "id") await checkTranslation(route, text);
  if (!options.url) await checkScripts(url, route, await response.text());
  await context.close();
}

/** Both languages of a page name the same two addresses, and English is the default. */
function checkLanguages(route, languages) {
  const english = route.replace(/^\/id(?=\/|$)/, "") || "/";
  const indonesian = english === "/" ? "/id" : `/id${english}`;
  const expected = { en: english, id: indonesian, "x-default": english };
  for (const [language, address] of Object.entries(expected)) {
    if (languages[language] !== address) {
      report(route, `hreflang ${language} is ${languages[language]}, not ${address}`);
    }
  }
}

async function checkText(route, text) {
  const file = path.join(textFolder, localeOf(route), `${fileNameOf(route)}.txt`);
  if (options.update) {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, text);
    return;
  }
  const savedText = await readFile(file, "utf8").catch(() => "");
  if (text === savedText) return;
  const savedLines = new Set(savedText.split("\n"));
  const newLine = text.split("\n").find((line) => !savedLines.has(line));
  report(
    route,
    `the text changed near "${newLine ?? "a removed line"}". Use --update to accept it`,
  );
}

/** These words are the same in both languages. */
const sharedWords = new Set([
  "Halmahera",
  "Software",
  "GitHub",
  "Menu",
  "support@halmahera.site",
  "SATUSEHAT",
  "Toko Melati",
  "Data",
  "Distributor",
  "96%",
  "“",
  "”",
]);

/** An Indonesian page with an English line has text that nobody translated. */
async function checkTranslation(route, text) {
  const file = path.join(textFolder, "en", `${fileNameOf(route)}.txt`);
  const englishLines = new Set((await readFile(file, "utf8")).split("\n"));
  for (const line of new Set(text.split("\n"))) {
    const words = line.replace(/^(title|description|aria-label|alt): /, "");
    const isSource = /^\[\d\] /.test(line);
    const isShared = isSource || sharedWords.has(words) || !/[a-z]{3}/i.test(words);
    if (englishLines.has(line) && !isShared) report(route, `"${line}" is in English`);
  }
}

async function checkScripts(url, route, html) {
  const links = new Set([...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map(([, link]) => link));
  const sizes = await Promise.all(
    [...links].map(async (link) => {
      const file = await fetch(new URL(link, url));
      return gzipSync(Buffer.from(await file.arrayBuffer())).length;
    }),
  );
  const totalKb = sizes.reduce((total, size) => total + size, 0) / 1024;
  console.log(`${route}  ${totalKb.toFixed(1)} kB of scripts`);
  if (totalKb > scriptBudgetKb) report(route, `scripts are ${totalKb.toFixed(1)} kB`);
}

/** Moving properties. A fade or a color change is fine for visitors who ask for less motion. */
const movingProperties = ["transform", "translate", "scale", "rotate", "filter", "height", "width"];

async function checkStillness(page, route) {
  const movements = await page.evaluate((properties) => {
    const animations = document.getAnimations().filter((animation) => {
      if (animation.playState !== "running") return false;
      const frames = animation.effect.getKeyframes();
      return properties.some((name) => new Set(frames.map((frame) => frame[name])).size > 1);
    });
    return animations.map(({ effect }) => `${effect.target.tagName}.${effect.target.className}`);
  }, movingProperties);
  for (const element of new Set(movements)) report(route, `${element} moves with reduced motion`);
}

/** The visitor keeps the language on each link, except on the link to the other language. */
async function checkLinks(page, route) {
  const paths = await page.evaluate(() =>
    [...document.querySelectorAll("a[href^='/']:not([hreflang])")].map((link) => link.pathname),
  );
  for (const path of new Set(paths)) {
    if (localeOf(path) !== localeOf(route))
      report(route, `the link to ${path} changes the language`);
  }
}

/** Late images load and headings appear only when they are on screen. */
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight / 2;
    for (let top = 0; top < document.body.scrollHeight; top += step) {
      window.scrollTo({ top, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(700);
}

async function checkOnScreen(browser, url, route, [screenName, viewport]) {
  const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
  const page = await context.newPage();
  page.on("pageerror", (error) => report(route, `error: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") report(route, `console: ${message.text()}`);
  });
  await page.goto(new URL(route, url).href, { waitUntil: "networkidle" });

  function takePicture(name, fullPage = false) {
    const file = `${fileNameOf(route)}-${screenName}${name}.png`;
    return page.screenshot({ path: path.join(pictureFolder, localeOf(route), file), fullPage });
  }

  await checkStillness(page, route);
  await scrollThrough(page);
  await checkStillness(page, route);
  await checkLinks(page, route);
  await takePicture("", true);
  if (isHome(route)) {
    for (const stop of storyStops) {
      await page.goto(new URL(`${route}#${stop}`, url).href);
      await page.waitForTimeout(600);
      await takePicture(`-${stop}`);
    }
  }

  if (isHome(route)) await checkStoryLines(page, route);
  if (screenName === "phone") {
    await page.setViewportSize({ width: narrowestWidth, height: viewport.height });
    if (isHome(route)) await checkStoryLines(page, route);
    const extraWidth = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    const isHeaderFull = await page.evaluate(() => {
      const header = document.querySelector(".site-header");
      return header.scrollWidth > header.clientWidth;
    });
    if (isHeaderFull) report(route, `the header is too narrow at ${narrowestWidth} px`);
    if (extraWidth > 0)
      report(route, `scrolls sideways by ${extraWidth} px at ${narrowestWidth} px`);
  }
  await context.close();
}

/** The hero title and the descriptions have two lines at most. On phones the hero description may be longer. */
async function checkStoryLines(page, route) {
  const longTexts = await page.evaluate(() =>
    [
      ...document.querySelectorAll(
        innerWidth < 640
          ? ".story-copy h1, .story-body"
          : ".story-copy h1, .story-body, .story-intro",
      ),
    ]
      .filter((text) => text.offsetHeight > 2.5 * parseFloat(getComputedStyle(text).lineHeight))
      .map((text) => text.textContent),
  );
  for (const text of longTexts) {
    report(route, `"${text}" has more than two lines at ${page.viewportSize().width} px`);
  }
}

async function checkMissingPage(url, route) {
  const response = await fetch(new URL(route, url));
  const html = await response.text();
  if (response.status !== 404) report(route, `status is ${response.status}`);
  if (!html.includes("</h1>")) report(route, "the HTML has no heading");
}

/** The English pages have one address, without a prefix. */
async function checkRedirect(url, from, to) {
  const response = await fetch(new URL(from, url), { redirect: "manual" });
  const target = new URL(response.headers.get("location") ?? "/no-redirect", url).pathname;
  if (response.status !== 308 || target !== to) {
    report(from, `status is ${response.status} and it leads to ${target}, not to ${to}`);
  }
}

async function checkFile(url, file) {
  const { status } = await fetch(new URL(file, url));
  if (status !== 200) report(file, `status is ${status}`);
}

const ownPort = await findFreePort();
const site = options.url ? undefined : await startSite(ownPort);
const siteUrl = options.url ?? `http://localhost:${ownPort}`;

try {
  await waitForSite(siteUrl);
  await mkdir(pictureFolder, { recursive: true });
  const browser = await chromium.launch();
  const routes = positionals.length > 0 ? positionals.map(toRoute) : await readRoutes(siteUrl);
  for (const route of routes) {
    await checkHtml(browser, siteUrl, route);
    for (const screen of Object.entries(screens)) {
      await checkOnScreen(browser, siteUrl, route, screen);
    }
  }
  await checkMissingPage(siteUrl, "/missing-page");
  await checkMissingPage(siteUrl, "/id/missing-page");
  await checkRedirect(siteUrl, "/en/mark", "/mark");
  await checkRedirect(siteUrl, "/team", "/");
  for (const file of ["/mark.svg", "/robots.txt", "/design-system"]) await checkFile(siteUrl, file);
  await browser.close();
  console.log(`Checked ${routes.length} pages. Pictures are in ${pictureFolder}`);
} finally {
  site?.kill();
}

for (const problem of problems) console.error(problem);
process.exitCode = problems.length > 0 ? 1 : 0;
