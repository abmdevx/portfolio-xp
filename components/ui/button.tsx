import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

/** XP push buttons. Look lives in globals.css (.xp-btn) so light and dark share one definition. */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 text-[0.8125rem] whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "xp-btn",
        primary: "xp-btn xp-btn--primary",
        green: "xp-btn xp-btn--green",
        outline: "xp-btn",
        secondary: "xp-btn",
        ghost: "rounded-sm hover:bg-accent hover:text-accent-foreground",
        link: "rounded-none px-0 text-primary underline underline-offset-2 hover:text-[#ff6600]",
      },
      size: {
        default: "h-8 min-w-[4.5rem] px-4",
        sm: "h-7 px-3 text-xs",
        lg: "h-10 px-6 text-sm",
        icon: "size-9",
        "icon-sm": "size-7",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
