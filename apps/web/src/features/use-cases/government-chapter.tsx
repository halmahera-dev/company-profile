"use client";

import { cn } from "@halmahera/ui/lib/utils";
import { useState } from "react";

import { Chapter } from "./chapter";
import { QuestionExample, RecordsExample, ReportsExample } from "./government-examples";
import { useCases } from "./use-cases";

const stories = [
  {
    question: useCases.government.question,
    title: "Handle a hundred reports about one broken road together.",
    body: "AI groups reports about the same problem and suggests who should handle them. Your officer confirms.",
    toStart:
      "To start, we need one month of old reports with the names removed, and a list of which office handles what.",
    Example: ReportsExample,
  },
  {
    question: "Why are there two records?",
    title: "Find the records that don’t match.",
    body: "AI compares names, addresses and ID numbers across your systems. Your officer checks each mismatch before you change anyone’s benefits.",
    toStart:
      "To start, we need a small sample from two of your systems with made-up names, and one officer who checks records today.",
    Example: RecordsExample,
  },
  {
    question: "Can I sell food from my house?",
    title: "Let citizens ask in their own words.",
    body: "AI answers from your official documents and shows the rule it used. Your staff answer the questions it can’t.",
    toStart:
      "To start, we need the documents your staff use today and the twenty questions they answer most.",
    Example: QuestionExample,
  },
];

export function GovernmentChapter() {
  const [selected, setSelected] = useState(0);
  const { question, Example, ...answer } = stories[selected];

  return (
    <Chapter
      useCase={useCases.government}
      question={question}
      answer={answer}
      layout="wide"
      example={<Example />}
      picker={
        <div
          role="group"
          aria-label="Three examples for government"
          className="mt-5.5 -ml-3.5 grid justify-items-start gap-0.5"
        >
          {stories.map(function renderQuestion(story, index) {
            const isSelected = index === selected;
            return (
              <button
                key={story.question}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelected(index)}
                className={cn(
                  "hanging-quote-small rounded-xl px-3.5 py-2 text-left type-body text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40",
                  isSelected && "bg-accent text-foreground",
                )}
              >
                “{story.question}”
              </button>
            );
          })}
        </div>
      }
    />
  );
}
