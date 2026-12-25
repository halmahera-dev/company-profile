import type { Metadata } from "next";

import type { Locale } from "./locales";

import { localizePath } from "./paths";

export function pageMetadata({
  locale,
  path,
  ...text
}: {
  locale: Locale;
  path: `/${string}`;
  title?: string;
  description?: string;
}): Metadata {
  return {
    ...text,
    alternates: { canonical: localizePath(path, locale) },
  };
}
