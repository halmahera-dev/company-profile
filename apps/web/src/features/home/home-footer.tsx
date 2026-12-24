import Link from "next/link";

import { ThemeSwitch } from "@/components/theme-switch";
import { pageLinks } from "@/features/home/links";
import { Mark } from "@/features/mark/mark";
import { contactEmail } from "@/features/profile/components/site-header";

export function HomeFooter() {
  const linkStyle = "transition-colors hover:text-foreground";

  return (
    <footer className="home-column flex flex-wrap items-center justify-between gap-6 pt-20 pb-10 text-sm text-muted-foreground lg:pt-24">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <Mark className="size-5 text-foreground" />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
          {pageLinks.map(function renderLink(link) {
            return (
              <a key={link.href} href={link.href} className={linkStyle}>
                {link.label}
              </a>
            );
          })}
          <Link href="/team" className={linkStyle}>
            Team
          </Link>
          <a href="https://github.com/halmahera-dev" className={linkStyle}>
            GitHub
          </a>
        </nav>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <a href={`mailto:${contactEmail}`} className={linkStyle}>
          {contactEmail}
        </a>
        <ThemeSwitch />
      </div>
    </footer>
  );
}
