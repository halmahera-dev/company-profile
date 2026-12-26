import type { Locale, Localized } from "./locales";

const numberLocales: Localized<string> = { en: "en-US", id: "id-ID" };

export function formatNumber(value: number, locale: Locale, fractionDigits = 0) {
  return value.toLocaleString(numberLocales[locale], {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}
