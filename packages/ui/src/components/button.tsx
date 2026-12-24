import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "@halmahera/ui/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 pressable items-center justify-center rounded-full font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,scale] outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 disabled:has-data-[slot=spinner]:opacity-70 aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-button hover:bg-foreground",
        brand:
          "bg-brand text-brand-foreground shadow-button-brand hover:bg-[color-mix(in_srgb,var(--brand)_90%,var(--background))]",
        outline:
          "text-foreground inset-ring inset-ring-border hover:bg-accent aria-expanded:bg-accent",
        secondary:
          "bg-button-secondary text-foreground shadow-button-secondary hover:bg-button-secondary-hover aria-expanded:bg-button-secondary-hover",
        ghost:
          "text-muted-foreground hover:bg-accent hover:text-foreground aria-expanded:bg-accent aria-expanded:text-foreground aria-[current]:bg-accent aria-[current]:text-foreground",
        destructive:
          "bg-destructive/15 text-destructive-text hover:bg-destructive/25 focus-visible:ring-destructive/30",
        link: "text-muted-foreground underline-offset-4 hover:text-foreground hover:underline",
      },
      size: {
        default: "h-9.5 gap-2 px-3.5 type-ui",
        xs: "h-6 gap-2 px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-2 px-3 type-ui",
        lg: "h-12 gap-2 px-5 text-[15px]/5 tracking-[-0.01em]",
        icon: "size-9.5 type-ui",
        "icon-xs": "size-6 text-xs [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7 type-ui",
        "icon-lg": "size-12 text-[15px]/5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
