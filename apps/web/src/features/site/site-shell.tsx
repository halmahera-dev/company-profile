import { bookingLabels } from "@/components/booking-button";
import { type Locale } from "@/i18n/locales";
import { localizePath } from "@/i18n/paths";

import { siteContent } from "./content";
import { buildLanguageLink, buildMainMenu } from "./menu";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import "./site.css";

/** The header, footer and page width of every public page. */
export function SiteShell({
  locale,
  path,
  hasContact = false,
  children,
}: {
  locale: Locale;
  path: `/${string}`;
  /** Set this when the page has its own section with the id "contact". */
  hasContact?: boolean;
  children: React.ReactNode;
}) {
  const { menu, mainMenu } = siteContent[locale];

  return (
    <div id="top" data-site className="min-h-svh overflow-x-clip bg-background text-foreground">
      <SiteHeader
        homeLink={localizePath("/#top", locale)}
        items={buildMainMenu(locale, path)}
        otherLanguage={buildLanguageLink(locale, path)}
        contact={{
          href: hasContact ? "#contact" : localizePath("/#contact", locale),
          label: bookingLabels[locale],
        }}
        labels={{ menu, mainMenu }}
      />
      <main>{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}
