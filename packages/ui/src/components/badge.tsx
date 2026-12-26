import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "@halmahera/ui/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full px-2.5 text-xs font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 has-data-[slot=badge-marker]:pl-2 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-foreground",
        brand: "bg-brand-subtle text-brand-text inset-ring inset-ring-brand-edge",
        secondary: "bg-surface-raised text-foreground inset-ring inset-ring-border",
        outline: "text-foreground inset-ring inset-ring-border [a]:hover:bg-accent",
        success: "bg-success-subtle text-success-text inset-ring inset-ring-success-edge",
        warning: "bg-warning-subtle text-warning-text inset-ring inset-ring-warning-edge",
        destructive:
          "bg-destructive-subtle text-destructive-text inset-ring inset-ring-destructive-edge",
        info: "bg-info-subtle text-body inset-ring inset-ring-info-edge",
        ghost: "text-muted-foreground [a]:hover:text-foreground",
        link: "text-foreground underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

/** A square status mark. Always put a word beside it. */
function BadgeMarker({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge-marker"
      aria-hidden="true"
      className={cn(
        "size-1.5 shrink-0 bg-muted-foreground in-data-[variant=brand]:bg-brand-text in-data-[variant=default]:bg-primary-foreground in-data-[variant=destructive]:bg-destructive in-data-[variant=success]:bg-success in-data-[variant=warning]:bg-warning",
        className,
      )}
      {...props}
    />
  );
}

export { Badge, BadgeMarker, badgeVariants };
