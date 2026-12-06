"use client";

import { X } from "lucide-react";

import type { SectionId } from "@/data/navigation";
import { scrollToScene } from "@/lib/scroll-nav";

import styles from "./xp-window.module.css";

/** The red ✕ really works: it "closes" the window by moving on to the next section. */
export function WindowClose({ next, label }: { next: SectionId; label: string }) {
  return (
    <button type="button" className={`${styles.btn} ${styles.close}`} aria-label={label} onClick={() => scrollToScene(next)}>
      <X aria-hidden strokeWidth={3.5} />
    </button>
  );
}
