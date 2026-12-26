import { buttonVariants } from "@halmahera/ui/components/button";
import { cn } from "@halmahera/ui/lib/utils";
import * as NavigationMenuPrimitive from "@ui-sdk/react/navigation-menu";

const NavigationMenu = NavigationMenuPrimitive.NavigationMenu;
const NavigationMenuItem = NavigationMenuPrimitive.NavigationMenuItem;

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuList>) {
  return (
    <NavigationMenuPrimitive.NavigationMenuList
      className={cn("flex list-none items-center", className)}
      {...props}
    />
  );
}

/** The trigger stays still on press, so the panel does not jump. */
function NavigationMenuTrigger({
  size = "sm",
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuTrigger> & {
  size?: "sm" | "icon";
}) {
  return (
    <NavigationMenuPrimitive.NavigationMenuTrigger
      className={cn(buttonVariants({ variant: "ghost", size }), "active:scale-100", className)}
      {...props}
    />
  );
}

/** A bar link sits next to the triggers. A panel link is a row inside an open panel. */
function NavigationMenuLink({
  variant = "bar",
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuLink> & {
  variant?: "bar" | "panel";
}) {
  return (
    <NavigationMenuPrimitive.NavigationMenuLink
      className={cn(
        variant === "bar"
          ? buttonVariants({ variant: "ghost", size: "sm" })
          : "flex flex-col justify-center rounded-2xl px-2.5 py-2 type-ui font-medium transition-colors outline-none hover:bg-accent focus-visible:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-inset active:bg-accent aria-[current]:bg-accent max-md:min-h-12 max-md:px-3.5 max-md:text-base",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuLinkDescription({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="navigation-menu-link-description"
      className={cn("type-ui font-normal text-muted-foreground", className)}
      {...props}
    />
  );
}

function NavigationMenuContent({
  className,
  ...props
}: Omit<React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuContent>, "className"> & {
  className?: string;
}) {
  return (
    <NavigationMenuPrimitive.NavigationMenuContent
      className={cn(
        "absolute start-0 top-0 w-max p-1 outline-none",
        "transition-[translate,opacity] duration-240 data-motion:data-ending-style:opacity-0 data-motion:data-starting-style:opacity-0",
        "data-[motion=from-end]:data-starting-style:translate-x-6 data-[motion=from-start]:data-starting-style:-translate-x-6",
        "data-[motion=to-end]:data-ending-style:translate-x-6 data-[motion=to-start]:data-ending-style:-translate-x-6",
        "motion-reduce:translate-x-0! motion-reduce:duration-160",
        className,
      )}
      {...props}
    />
  );
}

/** One panel for every item. It moves and resizes from one trigger to the next. */
function NavigationMenuViewport({
  sideOffset = 14,
  collisionPadding = 16,
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuPrimitive.NavigationMenuViewport>,
  "className"
> & { className?: string }) {
  return (
    <NavigationMenuPrimitive.NavigationMenuViewport
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={cn(
        "h-(--viewport-height) w-(--viewport-width) origin-(--transform-origin) overflow-hidden rounded-3xl bg-popover text-popover-foreground shadow-lg outline-none",
        "[transition:left_240ms_var(--ease-in-out),top_240ms_var(--ease-in-out),width_240ms_var(--ease-in-out),height_240ms_var(--ease-in-out),opacity_150ms_var(--ease-out),scale_150ms_var(--ease-out)]",
        "data-ending-style:scale-97 data-ending-style:opacity-0 data-ending-style:duration-100 data-starting-style:scale-97 data-starting-style:opacity-0",
        "motion-reduce:scale-100! motion-reduce:[transition:opacity_160ms_var(--ease-out)]",
        className,
      )}
      {...props}
    />
  );
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinkDescription,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
};
