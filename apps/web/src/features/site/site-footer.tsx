import Link from "next/link";

import { ThemeSwitch } from "@/components/theme-switch";
import { Mark } from "@/features/mark/mark";
import { type Locale } from "@/i18n/locales";
import { localizePath } from "@/i18n/paths";
import { contactEmail } from "@/lib/contact";

import { siteContent } from "./content";
import { buildServiceLinks } from "./menu";

export function SiteFooter({ locale }: { locale: Locale }) {
  const { footer, useCases, theme } = siteContent[locale];
  const linkStyle = "transition-colors hover:text-foreground";
  const links = [
    ...buildServiceLinks(locale),
    { href: localizePath("/use-cases", locale), label: useCases.label },
  ];

  return (
    <footer className="site-column flex flex-wrap items-center justify-between gap-6 pt-20 pb-10 text-sm text-muted-foreground lg:pt-24">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <Mark className="size-5 text-foreground" />
        <nav aria-label={footer} className="flex flex-wrap gap-x-6 gap-y-3">
          {links.map(function renderLink(link) {
            return (
              <Link key={link.href} href={link.href} className={linkStyle}>
                {link.label}
              </Link>
            );
          })}
          <a href="https://github.com/halmahera-dev" className={linkStyle}>
            GitHub
          </a>
        </nav>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <a href={`mailto:${contactEmail}`} className={linkStyle}>
          {contactEmail}
        </a>
        <ThemeSwitch {...theme} />
      </div>
    </footer>
  );
}
