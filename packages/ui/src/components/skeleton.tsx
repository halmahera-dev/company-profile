import { cn } from "@halmahera/ui/lib/utils";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-2xl bg-surface-raised", className)}
      {...props}
    />
  );
}

export { Skeleton };
