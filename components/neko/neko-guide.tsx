"use client";

import * as React from "react";

import { useActiveScene } from "@/lib/scene-store";

import { useNeko } from "./neko-provider";

/**
 * Invisible helper. When the visitor reaches a new section (scroll, keyboard, touch or the drawer)
 * the cat trots over to that section's taskbar button, unless a real mouse is steering.
 */
export function NekoGuide() {
  const active = useActiveScene();
  const { summon, awake } = useNeko();
  const first = React.useRef(true);

  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!awake) return;
    const t = window.setTimeout(() => {
      const spot = document.querySelector(`[data-neko-spot="${active}"]`);
      if (spot) summon(spot);
    }, 700);
    return () => window.clearTimeout(t);
  }, [active, awake, summon]);

  return null;
}
