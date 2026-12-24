import type { Metadata } from "next";

import interLatin from "@halmahera/ui/fonts/inter-latin.woff2";
import { preload } from "react-dom";

import "../index.css";
import Providers from "@/components/providers";
import { siteDescription, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: "Halmahera",
  title: {
    default: "Halmahera · Software that feels good to use",
    template: "%s · Halmahera",
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Halmahera",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  preload(interLatin, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
