export const locales = ["en", "id"] as const;

export type Locale = (typeof locales)[number];

export type Localized<Content> = Record<Locale, Content>;

/** The [lang] layout accepts no other value, so this only narrows the type. */
export function toLocale(lang: string): Locale {
  return lang === "id" ? "id" : "en";
}
