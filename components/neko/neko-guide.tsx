"use client";

import * as React from "react";

import { useFocusId } from "@/lib/os-store";

import { useNeko } from "./neko-provider";

/**
 * Invisible helper. When a different window takes focus, the cat trots over to that window's
 * taskbar button, unless a real mouse is steering.
 */
export function NekoGuide() {
  const focusId = useFocusId();
  const { summon, awake } = useNeko();
  const first = React.useRef(true);

  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!awake || !focusId) return;
    const t = window.setTimeout(() => {
      const spot = document.querySelector(`[data-neko-spot="${focusId}"]`);
      if (spot) summon(spot);
    }, 500);
    return () => window.clearTimeout(t);
  }, [focusId, awake, summon]);

  return null;
}
