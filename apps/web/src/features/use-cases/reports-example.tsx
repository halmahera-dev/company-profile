"use client";

import { useState } from "react";

import type { UseCaseContent } from "./content";

import { ExampleNote, ExampleRow, ExampleScreen, type SharedText } from "./example-screen";

type ReportStep = "new" | "grouped" | "confirmed";

export function ReportsExample({
  text,
  shared,
}: {
  text: UseCaseContent["examples"]["government"];
  shared: SharedText;
}) {
  const [step, setStep] = useState<ReportStep>("new");

  if (step === "new") {
    return (
      <ExampleScreen
        label={shared.label}
        title={text.title}
        status={text.status}
        announcement=""
        action={{ label: text.group, onPress: () => setStep("grouped") }}
      >
        {text.reports.map(function renderReport(report) {
          return (
            <ExampleRow key={report.text} label={report.text}>
              {report.day}
            </ExampleRow>
          );
        })}
        <ExampleNote>{text.more}</ExampleNote>
      </ExampleScreen>
    );
  }

  return (
    <ExampleScreen
      label={shared.label}
      title={text.groupedTitle}
      status={text.groupedStatus}
      announcement={step === "grouped" ? text.groupedAnnouncement : text.confirmedAnnouncement}
      action={
        step === "grouped"
          ? { label: text.confirm, onPress: () => setStep("confirmed") }
          : { label: shared.startAgain, onPress: () => setStep("new"), isQuiet: true }
      }
      secondAction={
        step === "grouped" ? { label: text.showReports, onPress: () => setStep("new") } : undefined
      }
    >
      {step === "grouped" ? (
        <>
          <ExampleRow label={text.suggestedOffice} tone="good" isSelected className="swap-in">
            {text.office}
          </ExampleRow>
          <ExampleNote className="swap-in">{text.groupedNote}</ExampleNote>
        </>
      ) : (
        <>
          <ExampleRow label={text.officer} tone="good" className="swap-in">
            {text.confirmed}
          </ExampleRow>
          <ExampleRow label={text.office} tone="good" isSelected className="swap-in">
            {text.hasReport}
          </ExampleRow>
          <ExampleNote className="swap-in">{text.confirmedNote}</ExampleNote>
        </>
      )}
    </ExampleScreen>
  );
}
