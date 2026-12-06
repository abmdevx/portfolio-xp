"use client";

import type { CSSProperties } from "react";
import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { resolvedTheme } = useTheme();
  return (
    <Sonner
      theme={(resolvedTheme as ToasterProps["theme"]) ?? "system"}
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "#000",
          "--border-radius": "3px",
        } as CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "!font-sans !text-[0.8125rem] !shadow-[2px_2px_4px_rgb(0_0_0/0.4)]",
          description: "!text-[0.75rem] !opacity-80",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
