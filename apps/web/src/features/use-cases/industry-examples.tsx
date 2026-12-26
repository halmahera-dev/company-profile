"use client";

import { Button } from "@halmahera/ui/components/button";
import { useEffect, useState } from "react";

import { fill } from "@/i18n/fill";

import type { UseCaseContent } from "./content";

import { ExampleNote, ExampleRow, ExampleScreen, type SharedText } from "./example-screen";

type SignatureStep = "missing" | "waiting" | "signed";

const signatureTones = { missing: "late", waiting: "plain", signed: "good" } as const;

export function ClaimsExample({
  text,
  shared,
}: {
  text: UseCaseContent["examples"]["hospitals"];
  shared: SharedText;
}) {
  const [step, setStep] = useState<SignatureStep>("missing");
  const { status, announcement } = text.steps[step];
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
      label={shared.label}
      title={text.title}
      status={fill(text.status, { count: isSigned ? 19 : 18 })}
      statusTone={isSigned ? "good" : "plain"}
      announcement={announcement}
      action={
        isSigned
          ? { label: shared.startAgain, onPress: () => setStep("missing"), isQuiet: true }
          : {
              label: text.askDoctor,
              onPress: () => setStep("waiting"),
              isWaiting: step === "waiting",
            }
      }
    >
      <ExampleRow label={fill(text.record, { number: 2042 })} tone="good">
        {text.sent}
      </ExampleRow>
      <ExampleRow
        label={fill(text.record, { number: 2043 })}
        tone={signatureTones[step]}
        isSelected
      >
        <span key={step} className={step === "missing" ? undefined : "swap-in"}>
          {status}
        </span>
      </ExampleRow>
      <ExampleRow label={fill(text.record, { number: 2044 })} tone="good">
        {text.sent}
      </ExampleRow>
      <ExampleRow label={text.moreRecords} tone="good">
        {text.sent}
      </ExampleRow>
    </ExampleScreen>
  );
}

export function ContainerExample({
  text,
  shared,
}: {
  text: UseCaseContent["examples"]["freight"];
  shared: SharedText;
}) {
  const [isDelayed, setIsDelayed] = useState(false);
  const delay = isDelayed ? text.late : text.onTime;

  return (
    <ExampleScreen
      label={shared.label}
      caption={text.caption}
      title={text.title}
      status={delay.status}
      announcement={delay.announcement}
      action={{
        label: isDelayed ? shared.startAgain : text.addDelay,
        onPress: () => setIsDelayed(!isDelayed),
        isQuiet: isDelayed,
      }}
    >
      <ExampleRow label={text.left} tone="good">
        {text.done}
      </ExampleRow>
      <ExampleRow label={text.atSea} isSelected>
        {text.now}
      </ExampleRow>
      <ExampleRow label={text.customs}>{delay.customsDay}</ExampleRow>
      <ExampleNote key={String(isDelayed)} className={isDelayed ? "swap-in" : undefined}>
        {delay.note}
      </ExampleNote>
    </ExampleScreen>
  );
}

type VisitStep = "unpaid" | "paid" | "sent";

const stock = 48;
const orderStep = 4;
const firstOrder = 20;

export function VisitExample({
  text,
  shared,
}: {
  text: UseCaseContent["examples"]["distributors"];
  shared: SharedText;
}) {
  const [step, setStep] = useState<VisitStep>("unpaid");
  const [sacks, setSacks] = useState(firstOrder);
  const { note, action } = text.steps[step];
  const isPaid = step !== "unpaid";
  const isSent = step === "sent";

  function startAgain() {
    setStep("unpaid");
    setSacks(firstOrder);
  }

  const actions = {
    unpaid: { label: action, onPress: () => setStep("paid") },
    paid: { label: action, onPress: () => setStep("sent") },
    sent: { label: action, onPress: startAgain, isQuiet: true },
  };

  return (
    <ExampleScreen
      label={shared.label}
      title="Toko Melati"
      status={text.visit}
      announcement={isPaid ? note : ""}
      action={actions[step]}
    >
      <ExampleRow label={text.stock}>
        {fill(text.sacks, { count: isSent ? stock - sacks : stock })}
      </ExampleRow>
      <ExampleRow label={text.order} className="py-1">
        {isSent ? (
          fill(text.sacks, { count: sacks })
        ) : (
          <div className="flex items-center gap-1 text-foreground">
            <Button
              variant="secondary"
              size="icon-sm"
              aria-label={text.fewer}
              disabled={sacks <= orderStep}
              focusableWhenDisabled
              onClick={() => setSacks(sacks - orderStep)}
            >
              −
            </Button>
            <output className="min-w-18 text-center">{fill(text.sacks, { count: sacks })}</output>
            <Button
              variant="secondary"
              size="icon-sm"
              aria-label={text.more}
              disabled={sacks >= stock}
              focusableWhenDisabled
              onClick={() => setSacks(sacks + orderStep)}
            >
              +
            </Button>
          </div>
        )}
      </ExampleRow>
      <ExampleRow label={text.invoice} tone={isPaid ? "good" : "late"} isSelected>
        {isPaid ? text.paidToday : text.late}
      </ExampleRow>
      <ExampleNote key={step} className={isPaid ? "swap-in" : undefined}>
        {note}
      </ExampleNote>
    </ExampleScreen>
  );
}
