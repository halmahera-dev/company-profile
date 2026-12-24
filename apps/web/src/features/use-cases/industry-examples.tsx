"use client";

import { Button } from "@halmahera/ui/components/button";
import { useEffect, useState } from "react";

import { ExampleNote, ExampleRow, ExampleScreen } from "./example-screen";

type SignatureStep = "missing" | "waiting" | "signed";

const signatureTexts = {
  missing: { status: "Needs a signature", tone: "late", announcement: "" },
  waiting: {
    status: "Waiting for the doctor",
    tone: "plain",
    announcement: "Waiting for the doctor.",
  },
  signed: {
    status: "Signed and sent",
    tone: "good",
    announcement: "Record 2043 is signed and sent.",
  },
} as const;

export function ClaimsExample() {
  const [step, setStep] = useState<SignatureStep>("missing");
  const { status, tone, announcement } = signatureTexts[step];
  const isSigned = step === "signed";

  useEffect(
    function signAfterAMoment() {
      if (step !== "waiting") return;
      const timer = setTimeout(() => setStep("signed"), 1500);
      return function stopWaiting() {
        clearTimeout(timer);
      };
    },
    [step],
  );

  return (
    <ExampleScreen
      title="Records for today"
      status={isSigned ? "19 of 19 sent" : "18 of 19 sent"}
      statusTone={isSigned ? "good" : "plain"}
      announcement={announcement}
      action={
        isSigned
          ? { label: "Start again", onPress: () => setStep("missing"), isQuiet: true }
          : {
              label: "Ask the doctor to sign",
              onPress: () => setStep("waiting"),
              isWaiting: step === "waiting",
            }
      }
    >
      <ExampleRow label="Record 2042" tone="good">
        Sent
      </ExampleRow>
      <ExampleRow label="Record 2043" tone={tone} isSelected>
        <span key={step} className={step === "missing" ? undefined : "swap-in"}>
          {status}
        </span>
      </ExampleRow>
      <ExampleRow label="Record 2044" tone="good">
        Sent
      </ExampleRow>
      <ExampleRow label="16 more records" tone="good">
        Sent
      </ExampleRow>
    </ExampleScreen>
  );
}

export function ContainerExample() {
  const [isDelayed, setIsDelayed] = useState(false);

  return (
    <ExampleScreen
      caption="Your customer sees"
      title="Container to Jakarta"
      status={isDelayed ? "Arrives Friday" : "Arrives Thursday"}
      announcement={isDelayed ? "Your customer now sees Friday." : ""}
      action={{
        label: isDelayed ? "Start again" : "Add a one-day delay",
        onPress: () => setIsDelayed(!isDelayed),
        isQuiet: isDelayed,
      }}
    >
      <ExampleRow label="Left Singapore" tone="good">
        Done
      </ExampleRow>
      <ExampleRow label="At sea" isSelected>
        Now
      </ExampleRow>
      <ExampleRow label="Customs check in Jakarta">
        {isDelayed ? "Friday morning" : "Thursday morning"}
      </ExampleRow>
      <ExampleNote key={String(isDelayed)} className={isDelayed ? "swap-in" : undefined}>
        {isDelayed
          ? "The ship is one day late. Your container now arrives on Friday."
          : "We will update this page if anything changes."}
      </ExampleNote>
    </ExampleScreen>
  );
}

type VisitStep = "unpaid" | "paid" | "sent";

const visitNotes: Record<VisitStep, string> = {
  unpaid: "Collect the last invoice before you send more.",
  paid: "The shop has paid. You can send the order.",
  sent: "Your office has the order.",
};

const STOCK = 48;
const ORDER_STEP = 4;
const FIRST_ORDER = 20;

export function VisitExample() {
  const [step, setStep] = useState<VisitStep>("unpaid");
  const [pieces, setPieces] = useState(FIRST_ORDER);
  const isPaid = step !== "unpaid";
  const isSent = step === "sent";

  function startAgain() {
    setStep("unpaid");
    setPieces(FIRST_ORDER);
  }

  const actions = {
    unpaid: { label: "Record the payment", onPress: () => setStep("paid") },
    paid: { label: "Send the order", onPress: () => setStep("sent") },
    sent: { label: "Start again", onPress: startAgain, isQuiet: true },
  };

  return (
    <ExampleScreen
      title="Toko Melati"
      status="Visit 6 of 14"
      announcement={isPaid ? visitNotes[step] : ""}
      action={actions[step]}
    >
      <ExampleRow label="Batik shirts in stock">
        {isSent ? STOCK - pieces : STOCK} pieces
      </ExampleRow>
      <ExampleRow label="New order" className="py-1">
        {isSent ? (
          `${pieces} pieces`
        ) : (
          <div className="flex items-center gap-1 text-foreground">
            <Button
              variant="secondary"
              size="icon-sm"
              aria-label="Order four fewer"
              disabled={pieces <= ORDER_STEP}
              focusableWhenDisabled
              onClick={() => setPieces(pieces - ORDER_STEP)}
            >
              −
            </Button>
            <output className="min-w-18 text-center">{pieces} pieces</output>
            <Button
              variant="secondary"
              size="icon-sm"
              aria-label="Order four more"
              disabled={pieces >= STOCK}
              focusableWhenDisabled
              onClick={() => setPieces(pieces + ORDER_STEP)}
            >
              +
            </Button>
          </div>
        )}
      </ExampleRow>
      <ExampleRow label="Last invoice" tone={isPaid ? "good" : "late"} isSelected>
        {isPaid ? "Paid today" : "14 days late"}
      </ExampleRow>
      <ExampleNote key={step} className={isPaid ? "swap-in" : undefined}>
        {visitNotes[step]}
      </ExampleNote>
    </ExampleScreen>
  );
}
