"use client";

import { ToggleGroup, ToggleGroupItem } from "@halmahera/ui/components/toggle-group";
import { ComputerIcon, Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const icons = [
  { value: "system", icon: ComputerIcon },
  { value: "light", icon: Sun03Icon },
  { value: "dark", icon: Moon02Icon },
] as const;

function subscribeToNothing() {
  return function stop() {};
}

/** The server does not know the saved theme, so no choice is marked until the page runs. */
function useIsHydrated() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
}

export function ThemeSwitch({
  label,
  choices,
}: {
  label: string;
  choices: Record<"system" | "light" | "dark", string>;
}) {
  const { theme, setTheme } = useTheme();
  const isHydrated = useIsHydrated();

  return (
    <div className="rounded-full inset-ring inset-ring-border">
      <ToggleGroup
        aria-label={label}
        size="icon"
        spacing={0.5}
        value={isHydrated && theme ? [theme] : []}
        onValueChange={function chooseTheme([choice]) {
          if (choice) setTheme(choice);
        }}
      >
        {icons.map(function renderChoice({ value, icon }) {
          return (
            <ToggleGroupItem key={value} value={value} aria-label={choices[value]}>
              <HugeiconsIcon icon={icon} />
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>
    </div>
  );
}
