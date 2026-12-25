import type { Route } from "next";

import { useCaseContent } from "@/features/use-cases/content";
import { useCases } from "@/features/use-cases/use-cases";
import { type Locale } from "@/i18n/locales";
import { localizePath } from "@/i18n/paths";

import { siteContent } from "./content";

interface PanelLink {
  href: Route;
  label: string;
  description: string;
}

/** An item with a panel opens it on wide screens and is a plain link on phones. */
export interface MenuItem {
  href: Route;
  label: string;
  isCurrent?: boolean;
  panel?: { heading?: string; links: PanelLink[]; allLabel?: string };
}

export interface LanguageLink {
  href: Route;
  locale: Locale;
  name: string;
  switchLabel: string;
}

const languages = {
  en: { name: "English", switchLabel: "EN, read in English" },
  id: { name: "Bahasa Indonesia", switchLabel: "ID, baca dalam Bahasa Indonesia" },
};

/** Leads to the same page in the other language. */
export function buildLanguageLink(locale: Locale, path: `/${string}`): LanguageLink {
  const other = locale === "en" ? "id" : "en";
  return { ...languages[other], locale: other, href: localizePath(path, other) };
}

export function buildServiceLinks(locale: Locale): PanelLink[] {
  return siteContent[locale].services.links.map(function toLink({ stop, label, description }) {
    return { href: localizePath(`/#${stop}`, locale), label, description };
  });
}

export function buildMainMenu(locale: Locale, path: `/${string}`): MenuItem[] {
  const { services, useCases: useCaseLabels, about } = siteContent[locale];
  const useCaseLinks = Object.values(useCases).map(function toLink({ id }) {
    const { industry, summary } = useCaseContent[locale].names[id];
    return {
      href: localizePath(`/use-cases/${id}`, locale),
      label: industry,
      description: summary,
    };
  });

  return [
    {
      href: localizePath("/#design", locale),
      label: services.label,
      panel: { links: buildServiceLinks(locale) },
    },
    {
      href: localizePath("/use-cases", locale),
      label: useCaseLabels.label,
      isCurrent: path.startsWith("/use-cases"),
      panel: { heading: useCaseLabels.heading, links: useCaseLinks, allLabel: useCaseLabels.all },
    },
    { href: localizePath("/#about", locale), label: about },
  ];
}
