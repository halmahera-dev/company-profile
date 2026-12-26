import { expect, test } from "bun:test";

const features = `${import.meta.dir}/../features`;
const contentFiles = [...new Bun.Glob("*/content/{id,id-*}.ts").scanSync(features)];

const longestSentence = 28;

/** Each wrong form, and what to write in its place. */
const wrongForms = [
  [/\b(kamu|kalian|kau|engkau|punyamu|bisnismu|datamu|timmu)\b/i, "Anda"],
  [/—/, "two sentences"],
  [/(?<!LAPOR)!/, "a period"],
  [/&/, "dan"],
  [/\b(dll|dsb|mis|cth|e\.g|i\.e|etc)\./i, "seperti, misalnya, yaitu"],
  [/\bRp\s/, "Rp75.000, without a space"],
  [/\d\s%/, "50%, without a space"],
  [/\d,\d{3}\b/, "1.500.000, with periods"],
  [/\b\d{1,2}:\d{2}\b/, "10.00, with a period"],
  [/\d\s?[-–]\s?\d/, "hingga or sampai"],
  [/klik di sini|baca selengkapnya/i, "a link text that names the page"],
  [/\b(me)?manfaatkan\b/i, "gunakan"],
  [/\b(mem)?fasilitasi\b|\b(mem)?berdayakan\b/i, "bantu"],
  [/\b(ber)?kolaborasi\b|\b(ber)?sinergi\b/i, "bekerja sama"],
  [/\bdalam rangka\b|\bguna\b/i, "agar or supaya"],
  [/\bterkait\b|\bberkenaan dengan\b/i, "soal or tentang"],
  [
    /\b(ekosistem|akselerasi|transformasi digital|robust|leverage|solusi inovatif)\b/i,
    "a plain word",
  ],
  [/\b(penyandang cacat|cacat|gila|bodoh|abnormal)\b/i, "a word without stigma"],
];

function listTexts(value, place) {
  if (typeof value === "string") return [{ place, text: value }];
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, child]) => listTexts(child, `${place}.${key}`));
}

const modules = await Promise.all(contentFiles.map((file) => import(`${features}/${file}`)));
const texts = modules
  .flatMap((module, index) => listTexts({ ...module }, contentFiles[index]))
  .filter(({ text }) => !text.startsWith("/"));

test("each feature with English text is found", () => {
  const english = [...new Bun.Glob("*/content/en.ts").scanSync(features)];
  expect(english.length).toBeGreaterThan(0);
  expect(contentFiles).toEqual(
    expect.arrayContaining(english.map((file) => file.replace(/en\.ts$/, "id.ts"))),
  );
});

test("the Indonesian text follows the writing rules", () => {
  const problems = texts.flatMap(({ place, text }) =>
    wrongForms
      .filter(([pattern]) => pattern.test(text))
      .map(([pattern, better]) => `${place}: write ${better}, not "${text.match(pattern)[0]}"`),
  );
  expect(problems).toEqual([]);
});

test(`an Indonesian sentence has ${longestSentence} words at most`, () => {
  const problems = texts.flatMap(({ place, text }) =>
    text
      .split(/(?<=[.?])\s/)
      .filter((sentence) => sentence.split(/\s+/).length > longestSentence)
      .map((sentence) => `${place}: "${sentence}"`),
  );
  expect(problems).toEqual([]);
});
