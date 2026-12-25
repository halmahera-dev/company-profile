"use client";

import { Spinner } from "@halmahera/ui/components/spinner";
import {
  Alert02Icon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
  MultiplicationSignCircleIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";

/** Sonner sets its own --success-text and --warning-text, so the icons use --success and --warning. */
function Toaster({ ...props }: ToasterProps) {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-4 text-success" />,
        info: (
          <HugeiconsIcon icon={InformationCircleIcon} className="size-4 text-muted-foreground" />
        ),
        warning: <HugeiconsIcon icon={Alert02Icon} className="size-4 text-warning" />,
        error: (
          <HugeiconsIcon icon={MultiplicationSignCircleIcon} className="size-4 text-destructive" />
        ),
        loading: <Spinner />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "transparent",
          "--border-radius": "12px",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "px-4! py-3! gap-2.5! shadow-toast!",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
