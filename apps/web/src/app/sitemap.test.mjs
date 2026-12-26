import { expect, test } from "bun:test";

import { locales } from "@/i18n/locales";

import sitemap from "./sitemap";

const paths = sitemap().map(({ url }) => new URL(url).pathname);
const pages = [...new Bun.Glob("**/page.tsx").scanSync(`${import.meta.dir}/[lang]`)].map((file) =>
  file.replaceAll("\\", "/").replace(/\/?page\.tsx$/, ""),
);

/** "use-cases/[id]" matches "/use-cases/hospitals" and "/id/use-cases/hospitals". */
function matchPage(page, locale) {
  const prefix = locale === "en" ? "" : `/${locale}`;
  const path = page.replace(/\[\w+\]/g, "[^/]+");
  return new RegExp(`^${prefix}/?${path}$`);
}

for (const page of pages) {
  for (const locale of locales) {
    test(`the sitemap has "/${page}" in "${locale}", so verify opens it`, () => {
      expect(paths.some((path) => matchPage(page, locale).test(path))).toBe(true);
    });
  }
}
