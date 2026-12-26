import type { Metadata } from "next";

import { Document } from "@/components/document";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "Halmahera", template: "%s · Halmahera" },
};

export default function InternalLayout({ children }: LayoutProps<"/">) {
  return <Document locale="en">{children}</Document>;
}
