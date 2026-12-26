import { expect, test } from "bun:test";

import { sources } from "../sources.ts";
import { enStories } from "./en-stories.ts";
import { idStories } from "./id-stories.ts";

function readStory({ beforeExample, afterExample, toStart }) {
  return [...beforeExample, ...afterExample, toStart].join("\n");
}

/** English writes 1,234.5 and Indonesian writes 1.234,5. */
function toEnglishNumbers(text) {
  return text.replace(/\d[\d.,]*\d/g, (number) =>
    number.replace(/[.,]/g, (mark) => (mark === "." ? "," : ".")),
  );
}

/** Each number and each source mark, such as "50.6" and "[1]". */
function readNumbers(text) {
  return text.match(/\[\d+\]|\d+(?:[.,]\d+)*/g).sort();
}

function readTitle(source) {
  return source.match(/“.*”/)[0];
}

for (const useCase of Object.keys(enStories)) {
  test(`the ${useCase} story has the same numbers and source marks in both languages`, () => {
    const english = readStory(enStories[useCase]);
    const indonesian = toEnglishNumbers(readStory(idStories[useCase]));
    expect(readNumbers(indonesian)).toEqual(readNumbers(english));
  });

  test(`the ${useCase} story names each source, and keeps its title`, () => {
    const english = readStory(enStories[useCase]);
    for (const [index, { text }] of sources[useCase].entries()) {
      expect(english).toContain(`[${index + 1}]`);
      expect(readTitle(text.id)).toBe(readTitle(text.en));
    }
  });
}
