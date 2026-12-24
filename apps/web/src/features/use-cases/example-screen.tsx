"use client";

import { Button } from "@halmahera/ui/components/button";
import { cn } from "@halmahera/ui/lib/utils";
import { useRef } from "react";

type Tone = "plain" | "good" | "late";

const toneStyles: Record<Tone, string> = {
  plain: "text-muted-foreground",
  good: "text-success-text",
  late: "text-brand-text",
};

interface Action {
  label: string;
  onPress: () => void;
  isWaiting?: boolean;
  isQuiet?: boolean;
}

/* A small made-up screen. Screen readers hear the announcement when a button changes something. */
export function ExampleScreen({
  title,
  status,
  statusTone = "plain",
  caption,
  announcement,
  action,
  secondAction,
  children,
}: {
  title: string;
  status?: string;
  statusTone?: Tone;
  caption?: string;
  announcement: string;
  action: Action;
  secondAction?: Action;
  children: React.ReactNode;
}) {
  const actionRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      role="group"
      aria-label={`Example: ${title}`}
      className="example-screen rounded-4xl bg-card text-sm shadow-card"
    >
      {caption && <p className="px-2.5 pb-2 text-xs text-muted-foreground">{caption}</p>}
      <div className="flex justify-between gap-4 px-2.5 pb-2.5">
        <p className="font-semibold">{title}</p>
        <p className={cn("text-right tabular-nums", toneStyles[statusTone])}>{status}</p>
      </div>
      {children}
      {/* The same button stays through every step, so keyboard focus is not lost. */}
      <div className="mt-auto flex flex-wrap gap-2 px-2.5 pt-4">
        <Button
          ref={actionRef}
          variant={action.isQuiet ? "secondary" : "default"}
          disabled={action.isWaiting}
          focusableWhenDisabled
          onClick={action.onPress}
        >
          {action.label}
        </Button>
        {secondAction && (
          <Button
            variant="ghost"
            onClick={() => {
              secondAction.onPress();
              actionRef.current?.focus();
            }}
          >
            {secondAction.label}
          </Button>
        )}
      </div>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}

export function ExampleRow({
  label,
  tone = "plain",
  isSelected = false,
  className,
  children,
}: {
  label: string;
  tone?: Tone;
  isSelected?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex min-h-10 items-center justify-between gap-4 rounded-xl px-2.5 py-2",
        isSelected && "bg-surface-raised",
        className,
      )}
    >
      <p className={cn(label.startsWith("“") && "hanging-quote-small")}>{label}</p>
      <div className={cn("shrink-0 text-right tabular-nums", toneStyles[tone])}>{children}</div>
    </div>
  );
}

export function ExampleNote({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p className={cn("px-2.5 py-2 text-pretty text-muted-foreground", className)} {...props} />
  );
}
