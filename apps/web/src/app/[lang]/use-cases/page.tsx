import { SiteShell } from "@/features/site/site-shell";
import { UseCasesContent } from "@/features/use-cases/use-cases-content";
import { toLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/use-cases">) {
  return pageMetadata({
    locale: toLocale((await params).lang),
    path: "/use-cases",
    title: "Use cases",
    description:
      "Questions that government, hospitals, freight, distributors and exporters hear every day, and how we would solve each one.",
  });
}

export default async function UseCasesPage({ params }: PageProps<"/[lang]/use-cases">) {
  const locale = toLocale((await params).lang);

  return (
    <SiteShell locale={locale} path="/use-cases" hasContact>
      <UseCasesContent locale={locale} />
    </SiteShell>
  );
}
