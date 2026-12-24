import type { UseCase } from "./use-cases";

import { LetterPhoto } from "./letter-photo";

export interface Answer {
  title: string;
  body: string;
  toStart: string;
}

/* One industry: the question on its photo, our answer, and an example to try. */
export function Chapter({
  useCase,
  question = useCase.question,
  answer,
  layout,
  picker,
  example,
}: {
  useCase: UseCase;
  question?: string;
  answer: Answer;
  layout: "wide" | "photo-first" | "photo-last";
  picker?: React.ReactNode;
  example: React.ReactNode;
}) {
  return (
    <section
      id={useCase.id}
      aria-labelledby={`${useCase.id}-question`}
      data-layout={layout}
      className="chapter home-column"
    >
      <div className="chapter-photo dark">
        <LetterPhoto photo={useCase.photo} surface="chapter" />
        <p className="relative text-sm text-body">{useCase.industry}</p>
        <h2 id={`${useCase.id}-question`} className="chapter-question hanging-quote">
          “{question}”
        </h2>
      </div>
      <div className="chapter-answer">
        <div>
          <h3 className="chapter-title">{answer.title}</h3>
          <p className="mt-3 max-w-lg text-pretty text-muted-foreground">{answer.body}</p>
          {picker}
        </div>
        <div className="min-w-0">
          {example}
          <p className="mt-4.5 max-w-md text-sm/relaxed text-pretty text-muted-foreground">
            {answer.toStart}
          </p>
        </div>
      </div>
    </section>
  );
}
