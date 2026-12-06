"use client";

import * as React from "react";
import { Tabs as TabsPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col", className)} {...props} />;
}

/** XP property-sheet tabs: raised folder tabs sitting on the page edge. */
function TabsList({
  className,
  variant = "folder",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & { variant?: "folder" | "task" }) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        variant === "folder"
          ? "relative z-[1] inline-flex w-fit max-w-full items-end gap-px px-1"
          : "flex w-full flex-col items-stretch gap-0.5",
        className
      )}
      {...props}
    />
  );
}

function TabsTrigger({
  className,
  variant = "folder",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger> & { variant?: "folder" | "task" }) {
  if (variant === "task") {
    return (
      <TabsPrimitive.Trigger
        data-slot="tabs-trigger"
        className={cn(
          "flex w-full items-center gap-2 rounded-[3px] px-2 py-1.5 text-left text-[0.8125rem] text-[#0a246a] outline-none hover:bg-white/60 hover:underline focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:bg-white data-[state=active]:font-bold dark:text-white dark:hover:bg-white/15 dark:data-[state=active]:bg-white/25 [&_svg]:size-5 [&_svg]:shrink-0",
          className
        )}
        {...props}
      />
    );
  }
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative -mb-px inline-flex h-7 items-center justify-center gap-1.5 rounded-t-[3px] border border-b-0 border-[var(--win-line)] bg-[var(--win-face)] px-3 text-[0.8125rem] whitespace-nowrap text-[var(--win-text)] outline-none hover:bg-[var(--win-field)] focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[state=active]:z-[2] data-[state=active]:h-8 data-[state=active]:border-t-[3px] data-[state=active]:border-t-[#f5a623] data-[state=active]:bg-[var(--win-field)] data-[state=active]:font-bold [&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn("flex-1 outline-none", className)} {...props} />;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
