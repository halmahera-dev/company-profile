import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "@halmahera/ui/lib/utils";
import * as React from "react";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-2xl field-control px-3 text-base text-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:type-ui file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:type-ui",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
