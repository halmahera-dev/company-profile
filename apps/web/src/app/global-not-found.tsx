import type { Metadata } from "next";

import { Document } from "@/components/document";
import { NotFoundContent } from "@/features/not-found/not-found-content";
import { SiteShell } from "@/features/site/site-shell";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Page not found · Halmahera",
  robots: { index: false },
};

export default function NotFoundPage() {
  return (
    <Document locale="en">
      <SiteShell locale="en" path="/">
        <NotFoundContent />
      </SiteShell>
    </Document>
  );
}
