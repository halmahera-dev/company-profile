import { SiteShell } from "@/features/site/site-shell";
import { useCaseContent } from "@/features/use-cases/content";
import { UseCasesContent } from "@/features/use-cases/use-cases-content";
import { toLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/use-cases">) {
  const locale = toLocale((await params).lang);
  const { title, description } = useCaseContent[locale];

  return pageMetadata({ locale, path: "/use-cases", title, description });
}

export default async function UseCasesPage({ params }: PageProps<"/[lang]/use-cases">) {
  const locale = toLocale((await params).lang);

  return (
    <SiteShell locale={locale} path="/use-cases" hasContact>
      <UseCasesContent locale={locale} />
    </SiteShell>
  );
}
