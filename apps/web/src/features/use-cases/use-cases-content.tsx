import { type Locale } from "@/i18n/locales";

import { QuestionEnding } from "./question-ending";
import { UseCaseRow } from "./use-case-row";
import { useCases } from "./use-cases";
import "./use-cases.css";

export function UseCasesContent({ locale }: { locale: Locale }) {
  return (
    <>
      <div className="site-column grid gap-6 pt-32 pb-10 lg:pt-44">
        <h1 className="site-display max-w-176">Find the question you hear every day.</h1>
        <p className="max-w-150 text-lg/relaxed text-pretty text-muted-foreground">
          Choose a question to read how we would solve it. We made these examples to show what we
          can build. They are not our clients’ stories.
        </p>
      </div>
      <ul className="site-column lg:pt-6">
        {Object.values(useCases).map(function renderUseCase(useCase) {
          return (
            <li key={useCase.id}>
              <UseCaseRow useCase={useCase} locale={locale} />
            </li>
          );
        })}
      </ul>
      <QuestionEnding locale={locale} />
    </>
  );
}
