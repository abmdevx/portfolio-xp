"use client";

import { Moon, PawPrint } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { useNeko } from "./neko-provider";

/** Wake / sleep the cat. Renders nothing under reduced motion (the cat is never loaded then). */
export function NekoToggle() {
  const { awake, available, setAwake } = useNeko();
  if (!available) return null;

  const label = awake ? "Put the cat to sleep" : "Wake the cat up";
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className="size-7 rounded-sm text-white hover:bg-white/20 hover:text-white"
          aria-pressed={awake}
          aria-label={label}
          onClick={() => setAwake(!awake)}
        >
          {awake ? <PawPrint aria-hidden className="size-[1.1rem]" /> : <Moon aria-hidden className="size-[1.1rem]" />}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  );
}
