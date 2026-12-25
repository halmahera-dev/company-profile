import type { Metadata } from "next";

import { UseCasesContent } from "@/features/use-cases/use-cases-content";

export const metadata: Metadata = {
  title: "Use cases",
  description:
    "Questions that government, hospitals, freight, distributors and exporters hear every day, and how we would solve each one.",
  alternates: { canonical: "/use-cases" },
};

export default function UseCasesPage() {
  return <UseCasesContent />;
}
