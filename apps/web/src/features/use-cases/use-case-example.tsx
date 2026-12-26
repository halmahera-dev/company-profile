import type { Locale } from "@/i18n/locales";

import type { UseCaseContent } from "./content";
import type { UseCaseId } from "./use-cases";

import { FarmsExample } from "./farms-example";
import { ClaimsExample, ContainerExample, VisitExample } from "./industry-examples";
import { ReportsExample } from "./reports-example";

export function UseCaseExample({
  id,
  texts,
  locale,
}: {
  id: UseCaseId;
  texts: UseCaseContent["examples"];
  locale: Locale;
}) {
  const shared = { label: texts.label, startAgain: texts.startAgain };
  const examples: Record<UseCaseId, React.ReactNode> = {
    government: <ReportsExample text={texts.government} shared={shared} />,
    hospitals: <ClaimsExample text={texts.hospitals} shared={shared} />,
    freight: <ContainerExample text={texts.freight} shared={shared} />,
    distributors: <VisitExample text={texts.distributors} shared={shared} />,
    exporters: <FarmsExample text={texts.exporters} shared={shared} locale={locale} />,
  };

  return examples[id];
}
