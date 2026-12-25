import type { Metadata } from "next";

import { Document } from "@/components/document";
import { siteContent } from "@/features/site/content";
import { type Localized, locales, toLocale } from "@/i18n/locales";
import { siteUrl } from "@/lib/seo";

const openGraphLocales: Localized<string> = { en: "en_US", id: "id_ID" };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const locale = toLocale((await params).lang);
  const { title, description, shareImage } = siteContent[locale];

  return {
    metadataBase: siteUrl,
    applicationName: "Halmahera",
    title: {
      default: title,
      template: "%s · Halmahera",
    },
    description,
    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      siteName: "Halmahera",
      images: { url: shareImage.source, width: 1200, height: 630, alt: shareImage.alt },
    },
    twitter: {
      card: "summary_large_image",
    },
    robots: locale === "id" ? { index: false } : undefined,
  };
}

export default async function LanguageLayout({ params, children }: LayoutProps<"/[lang]">) {
  return <Document locale={toLocale((await params).lang)}>{children}</Document>;
}
