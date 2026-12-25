"use client";

import { useState } from "react";

import { ExampleNote, ExampleRow, ExampleScreen } from "./example-screen";

type ReportStep = "new" | "grouped" | "confirmed";

const reportAnnouncements: Record<ReportStep, string> = {
  new: "",
  grouped: "The reports are grouped. Suggested office: Public Works.",
  confirmed: "Confirmed. Public Works has the report.",
};

export function ReportsExample() {
  const [step, setStep] = useState<ReportStep>("new");
  const announcement = reportAnnouncements[step];

  if (step === "new") {
    return (
      <ExampleScreen
        title="Reports this week"
        status="100 new"
        announcement={announcement}
        action={{ label: "Group the reports", onPress: () => setStep("grouped") }}
      >
        <ExampleRow label="“There is a big hole near the school.”">Monday</ExampleRow>
        <ExampleRow label="“My motorbike fell on the broken road.”">Monday</ExampleRow>
        <ExampleRow label="“The road by the school is broken again.”">Tuesday</ExampleRow>
        <ExampleNote>There are 97 more.</ExampleNote>
      </ExampleScreen>
    );
  }

  return (
    <ExampleScreen
      title="Broken road near the school"
      status="100 reports"
      announcement={announcement}
      action={
        step === "grouped"
          ? { label: "Confirm", onPress: () => setStep("confirmed") }
          : { label: "Start again", onPress: () => setStep("new"), isQuiet: true }
      }
      secondAction={
        step === "grouped"
          ? { label: "Show the reports", onPress: () => setStep("new") }
          : undefined
      }
    >
      {step === "grouped" ? (
        <>
          <ExampleRow label="Suggested office" tone="good" isSelected className="swap-in">
            Public Works
          </ExampleRow>
          <ExampleNote className="swap-in">
            All 100 reports are about the same road, and Public Works repairs it.
          </ExampleNote>
        </>
      ) : (
        <>
          <ExampleRow label="Your officer" tone="good" className="swap-in">
            Confirmed
          </ExampleRow>
          <ExampleRow label="Public Works" tone="good" isSelected className="swap-in">
            Has the report
          </ExampleRow>
          <ExampleNote className="swap-in">
            Everyone who reported it can follow the repair.
          </ExampleNote>
        </>
      )}
    </ExampleScreen>
  );
}
