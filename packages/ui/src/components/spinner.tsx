import { cn } from "@halmahera/ui/lib/utils";

const ringSquares = [
  [0, 0],
  [4, 0],
  [8, 0],
  [8, 4],
  [8, 8],
  [4, 8],
  [0, 8],
  [0, 4],
] as const;

/** Sizes that are a multiple of 11px stay sharp. */
function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      viewBox="0 0 11 11"
      fill="currentColor"
      className={cn("size-2.75 shrink-0", className)}
      {...props}
    >
      {ringSquares.map(([x, y], index) => (
        <rect
          key={index}
          x={x}
          y={y}
          width="3"
          height="3"
          className="loader-square"
          style={{ "--square": index } as React.CSSProperties}
        />
      ))}
      <rect x="4" y="4" width="3" height="3" opacity="0.22" />
    </svg>
  );
}

export { Spinner };
