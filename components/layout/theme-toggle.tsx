"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { useNeko } from "@/components/neko/neko-provider";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { runThemeTransition } from "@/lib/theme-transition";
import { cn } from "@/lib/utils";

/**
 * Light ⇄ dark, spreading out from the button as a circle (see lib/theme-transition.ts).
 * The cat, if awake, trots over to the button as if to flip the switch.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const { summon } = useNeko();
  const ref = React.useRef<HTMLButtonElement>(null);

  const toggle = React.useCallback(() => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    void runThemeTransition(ref.current, () => setTheme(next));
    summon(ref.current);
  }, [resolvedTheme, setTheme, summon]);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          ref={ref}
          variant="ghost"
          size="icon-sm"
          className={cn("relative size-7 rounded-sm text-white hover:bg-white/20 hover:text-white", className)}
          aria-label="Toggle between light and dark theme"
          onClick={toggle}
        >
          {/* both icons always render; CSS picks one, so there is no hydration flash */}
          <Sun className="size-[1.15rem] scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute size-[1.15rem] scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">Light / dark</TooltipContent>
    </Tooltip>
  );
}
