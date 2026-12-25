import type { MetadataRoute } from "next";

import { useCases } from "@/features/use-cases/use-cases";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl.href, priority: 1 },
    { url: new URL("/use-cases", siteUrl).href, priority: 0.9 },
    ...Object.values(useCases).map(function toEntry({ id }) {
      return { url: new URL(`/use-cases/${id}`, siteUrl).href, priority: 0.8 };
    }),
    { url: new URL("/team", siteUrl).href, priority: 0.8 },
    { url: new URL("/mark", siteUrl).href, priority: 0.6 },
  ];
}
