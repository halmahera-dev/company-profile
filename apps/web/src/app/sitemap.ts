import type { MetadataRoute } from "next";

import { useCases } from "@/features/use-cases/use-cases";
import { locales } from "@/i18n/locales";
import { languageAlternates } from "@/i18n/paths";

function toEntries(path: `/${string}`, priority: number): MetadataRoute.Sitemap {
  const languages = languageAlternates(path);
  return locales.map((locale) => ({
    url: languages[locale],
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...toEntries("/", 1),
    ...toEntries("/use-cases", 0.9),
    ...Object.values(useCases).flatMap(({ id }) => toEntries(`/use-cases/${id}`, 0.8)),
    ...toEntries("/mark", 0.6),
  ];
}
