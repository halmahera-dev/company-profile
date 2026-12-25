import type { Route } from "next";

import type { Locale } from "./locales";

/** The English address has no prefix. A rewrite in next.config.ts leads it to the [lang] pages. */
export function localizePath(path: `/${string}`, locale: Locale) {
  if (locale === "en") return path as Route;
  return `/${locale}${path.replace(/^\/(?=#|$)/, "")}` as Route;
}
