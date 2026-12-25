import interLatin from "@halmahera/ui/fonts/inter-latin.woff2";
import { preload } from "react-dom";

import type { Locale } from "@/i18n/locales";

import "@/index.css";

import Providers from "./providers";

/** The html and body of every page. Next.js needs one for each root layout and for the 404 page. */
export function Document({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  preload(interLatin, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
