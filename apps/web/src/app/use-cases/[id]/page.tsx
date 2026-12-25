import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { UseCaseDetail } from "@/features/use-cases/use-case-detail";
import { useCases } from "@/features/use-cases/use-cases";

type Props = PageProps<"/use-cases/[id]">;

async function findUseCase(params: Props["params"]) {
  const { id } = await params;
  return Object.values(useCases).find((useCase) => useCase.id === id) ?? notFound();
}

export function generateStaticParams() {
  return Object.values(useCases).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, question, summary } = await findUseCase(params);
  return { title: question, description: summary, alternates: { canonical: `/use-cases/${id}` } };
}

export default async function UseCasePage({ params }: Props) {
  return <UseCaseDetail useCase={await findUseCase(params)} />;
}
