"use client";

import { useState } from "react";

import type { SectionId } from "@/data/navigation";
import { scrollToStep } from "@/lib/scroll-nav";
import { useMode, useSceneStep } from "@/lib/scene-store";

/**
 * The "beat" (tab, folder, group…) a scene is showing. On the pinned desktop it is derived from
 * scroll and choosing one scrolls to it; everywhere else it is ordinary local state.
 */
export function useBeat(id: SectionId): readonly [number, (beat: number) => void] {
  const mode = useMode();
  const pinned = useSceneStep(id);
  const [local, setLocal] = useState(0);
  return mode === "pin" ? [pinned, (n: number) => scrollToStep(id, n)] : [local, setLocal];
}
