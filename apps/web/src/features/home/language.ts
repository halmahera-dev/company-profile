export const languages = {
  en: { code: "en", href: "/", name: "English", switchLabel: "EN, read in English" },
  id: {
    code: "id",
    href: "/id",
    name: "Bahasa Indonesia",
    switchLabel: "ID, baca dalam Bahasa Indonesia",
  },
} as const;

export type Language = (typeof languages)[keyof typeof languages];
