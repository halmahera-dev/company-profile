import { notFound } from "next/navigation";

import { SiteShell } from "@/features/site/site-shell";
import { useCaseContent } from "@/features/use-cases/content";
import { UseCaseDetail } from "@/features/use-cases/use-case-detail";
import { useCases } from "@/features/use-cases/use-cases";
import { toLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

type Props = PageProps<"/[lang]/use-cases/[id]">;

async function findUseCase(params: Props["params"]) {
  const { id } = await params;
  return Object.values(useCases).find((useCase) => useCase.id === id) ?? notFound();
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(useCases).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props) {
  const locale = toLocale((await params).lang);
  const { id } = await findUseCase(params);
  const { question, summary } = useCaseContent[locale].names[id];

  return pageMetadata({
    locale,
    path: `/use-cases/${id}`,
    title: question,
    description: summary,
  });
}

export default async function UseCasePage({ params }: Props) {
  const locale = toLocale((await params).lang);
  const useCase = await findUseCase(params);

  return (
    <SiteShell locale={locale} path={`/use-cases/${useCase.id}`} hasContact>
      <UseCaseDetail useCase={useCase} locale={locale} />
    </SiteShell>
  );
}
