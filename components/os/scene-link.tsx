"use client";

import * as React from "react";

import type { SectionId } from "@/data/navigation";
import { scrollToScene } from "@/lib/scroll-nav";

/**
 * An in-page link that works in every display mode. On the pinned desktop the sections are not in
 * the document flow, so a plain #hash would do nothing; this scrolls to the right moment instead.
 */
export function SceneLink({
  to,
  onClick,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & { to: SectionId }) {
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        e.preventDefault();
        scrollToScene(to);
      }}
      {...props}
    />
  );
}
