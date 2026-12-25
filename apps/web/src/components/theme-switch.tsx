"use client";

import { ToggleGroup, ToggleGroupItem } from "@halmahera/ui/components/toggle-group";
import { ComputerIcon, Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const choices = [
  { value: "system", label: "System theme", icon: ComputerIcon },
  { value: "light", label: "Light theme", icon: Sun03Icon },
  { value: "dark", label: "Dark theme", icon: Moon02Icon },
];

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

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const isHydrated = useIsHydrated();

  return (
    <div className="rounded-full inset-ring inset-ring-border">
      <ToggleGroup
        aria-label="Theme"
        size="icon"
        spacing={0.5}
        value={isHydrated && theme ? [theme] : []}
        onValueChange={function chooseTheme([choice]) {
          if (choice) setTheme(choice);
        }}
      >
        {choices.map(function renderChoice({ value, label, icon }) {
          return (
            <ToggleGroupItem key={value} value={value} aria-label={label}>
              <HugeiconsIcon icon={icon} />
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>
    </div>
  );
}
