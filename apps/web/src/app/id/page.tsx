import type { Metadata } from "next";

import { IndonesianContent } from "@/features/home/indonesian-content";

/** A draft until the whole site is in Indonesian, so search engines skip it. */
export const metadata: Metadata = {
  title: "Bahasa Indonesia",
  description: "Kami membuat software yang nyaman dipakai.",
  alternates: { canonical: "/id" },
  robots: { index: false },
};

export default function IndonesianPage() {
  return <IndonesianContent />;
}
