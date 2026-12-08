"use client";

import { useEffect } from "react";

import { os } from "@/lib/os-store";

import { OsLogo } from "./os-logo";
import styles from "./progress-screen.module.css";

/** "Logging off…" and "Shutting down…": a short blue interstitial, then the next power state. */
export function ProgressScreen({ kind }: { kind: "logoff" | "shutdown" }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => (kind === "logoff" ? os.logOffDone() : os.shutdownDone()), reduced ? 500 : 1900);
    return () => window.clearTimeout(t);
  }, [kind]);

  const text = kind === "logoff" ? "Logging off…" : "Abdullah XP is shutting down…";
  return (
    <div className={styles.screen} role="status" aria-live="polite">
      <OsLogo size="sm" />
      <p className={styles.text}>{text}</p>
      <span className={styles.dots} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}
