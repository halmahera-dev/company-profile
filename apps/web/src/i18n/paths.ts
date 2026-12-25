import type { Route } from "next";

import { siteUrl } from "@/lib/seo";

import type { Locale } from "./locales";

/** The English address has no prefix. A rewrite in next.config.ts leads it to the [lang] pages. */
export function localizePath(path: `/${string}`, locale: Locale) {
  if (locale === "en") return path as Route;
  return `/${locale}${path.replace(/^\/(?=#|$)/, "")}` as Route;
}

/** Tells search engines where each language is. Readers of other languages get English. */
export function languageAlternates(path: `/${string}`) {
  return {
    en: new URL(localizePath(path, "en"), siteUrl).href,
    id: new URL(localizePath(path, "id"), siteUrl).href,
    "x-default": new URL(localizePath(path, "en"), siteUrl).href,
  };
}
