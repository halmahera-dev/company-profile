import { Button } from "@halmahera/ui/components/button";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

import { HomeShell } from "@/features/home/home-shell";
import { SystemTitle, systems } from "@/features/home/system-diagrams";

import { LetterPhoto } from "./letter-photo";
import { QuestionEnding } from "./question-ending";
import { stories } from "./stories";
import { UseCaseRow } from "./use-case-row";
import { type UseCase, useCases } from "./use-cases";
import "./use-cases.css";

function BackButton() {
  return (
    <div className="back-button">
      <Button variant="link" size="lg" nativeButton={false} render={<Link href="/use-cases" />}>
        <HugeiconsIcon icon={ArrowLeft01Icon} aria-hidden className="back-chevron" />
        Back to use case
      </Button>
    </div>
  );
}

function Paragraphs({ texts }: { texts: string[] }) {
  return texts.map(function renderParagraph(text) {
    return <p key={text}>{text}</p>;
  });
}

function nextUseCase({ id }: UseCase) {
  const all = Object.values(useCases);
  const index = all.findIndex((useCase) => useCase.id === id);
  return all[(index + 1) % all.length];
}

export function UseCaseDetail({ useCase }: { useCase: UseCase }) {
  const { beforeExample, Example, afterExample, toStart, sources } = stories[useCase.id];
  const { title, Diagram } = systems[useCase.id];

  return (
    <HomeShell currentPage="/use-cases">
      <article>
        <header className="story-column pt-24 pb-8 lg:pt-31 lg:pb-12">
          <BackButton />
          <p className="mt-6 flex items-center gap-2 text-muted-foreground lg:mt-9">
            <HugeiconsIcon icon={useCase.icon} aria-hidden className="size-4.5" />
            {useCase.industry}
          </p>
          <h1 className="home-display hanging-quote mt-5">“{useCase.question}”</h1>
        </header>
        <div className="home-column">
          <div className="story-photo dark" data-industry={useCase.id}>
            <LetterPhoto photo={useCase.photo} />
          </div>
        </div>
        <div className="story-column story-text pt-10 pb-9 lg:pt-16">
          <Paragraphs texts={beforeExample} />
        </div>
        <div className="story-column">
          <Example />
        </div>
        <div className="story-column story-text pt-12">
          <Paragraphs texts={afterExample} />
        </div>
        <div className="home-column py-14">
          <div className="system">
            <SystemTitle>{title}</SystemTitle>
            <Diagram />
          </div>
        </div>
        <div className="story-column story-text">
          <p>{toStart}</p>
        </div>
        <section
          aria-labelledby="sources"
          className="story-column pt-14 text-sm/5.5 text-muted-foreground"
        >
          <h2 id="sources" className="border-t border-rule pt-6 font-semibold text-foreground">
            Sources
          </h2>
          {sources.map(function renderSource({ text, link }, index) {
            return (
              <p key={link} className="mt-2.5 text-pretty">
                <a href={link} className="transition-colors hover:text-foreground">
                  [{index + 1}] {text}
                </a>
              </p>
            );
          })}
        </section>
      </article>
      <aside className="home-column pt-20 lg:pt-28">
        <p className="mb-5 text-muted-foreground">Read next</p>
        <UseCaseRow useCase={nextUseCase(useCase)} />
      </aside>
      <QuestionEnding />
    </HomeShell>
  );
}
