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

export function RecordsExample() {
  const [isCorrected, setIsCorrected] = useState(false);

  return (
    <ExampleScreen
      title="Records to check"
      status={isCorrected ? "2 left" : "3 left"}
      announcement={isCorrected ? "Both records now match." : ""}
      action={{
        label: isCorrected ? "Start again" : "Correct it to 12",
        onPress: () => setIsCorrected(!isCorrected),
        isQuiet: isCorrected,
      }}
    >
      <ExampleRow label="Civil registry">Jalan Melati 12</ExampleRow>
      <ExampleRow label="Social aid" tone={isCorrected ? "good" : "late"} isSelected>
        {isCorrected ? "Jalan Melati 12" : "Jalan Melati 21"}
      </ExampleRow>
      <ExampleNote key={String(isCorrected)} className={isCorrected ? "swap-in" : undefined}>
        {isCorrected
          ? "Both records now match. Your officer made the change, and the history shows when."
          : "The name and ID number match, but the house number is different. Your officer asks the family which one is right."}
      </ExampleNote>
    </ExampleScreen>
  );
}

export function QuestionExample() {
  const [isRuleShown, setIsRuleShown] = useState(false);

  return (
    <ExampleScreen
      title="Ask about a permit"
      announcement={isRuleShown ? "The rule is shown." : ""}
      action={{
        label: isRuleShown ? "Hide the rule" : "Show the rule",
        onPress: () => setIsRuleShown(!isRuleShown),
        isQuiet: isRuleShown,
      }}
    >
      <ExampleRow label="“Can I sell food from my house?”" isSelected />
      <ExampleNote>Yes. You need a business number first, and you can apply online.</ExampleNote>
      <ExampleRow label="From" tone="good">
        Home business guide, page 4
      </ExampleRow>
      {isRuleShown && (
        <ExampleNote className="hanging-quote-small swap-in">
          “A home food business needs a business number before it applies for a food permit.”
        </ExampleNote>
      )}
    </ExampleScreen>
  );
}
