import { ContactEnding } from "@/components/contact-ending";
import { type Locale } from "@/i18n/locales";

import { useCaseContent } from "./content";
import { UseCaseRow } from "./use-case-row";
import { useCases } from "./use-cases";
import "./use-cases.css";

export function UseCasesContent({ locale }: { locale: Locale }) {
  const { list, ending } = useCaseContent[locale];
  const { title, intro } = list;

  return (
    <>
      <div className="site-column grid gap-6 pt-32 pb-10 lg:pt-44">
        <h1 className="site-display max-w-176">{title}</h1>
        <p className="max-w-150 text-lg/relaxed text-pretty text-muted-foreground">{intro}</p>
      </div>
      <ul className="site-column lg:pt-6">
        {Object.values(useCases).map((useCase) => {
          return (
            <li key={useCase.id}>
              <UseCaseRow useCase={useCase} locale={locale} />
            </li>
          );
        })}
      </ul>
      <ContactEnding {...ending} locale={locale} />
    </>
  );
}
