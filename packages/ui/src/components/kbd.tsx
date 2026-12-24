import { cn } from "@halmahera/ui/lib/utils";

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-field px-1.25 font-sans text-xs font-medium text-muted-foreground inset-ring inset-ring-input select-none in-data-[slot=tooltip-content]:h-4.5 in-data-[slot=tooltip-content]:min-w-4.5 in-data-[slot=tooltip-content]:bg-background/12 in-data-[slot=tooltip-content]:px-1 in-data-[slot=tooltip-content]:text-background in-data-[slot=tooltip-content]:inset-ring-0 [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
