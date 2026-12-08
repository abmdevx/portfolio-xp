"use client";

import { useEffect, useRef } from "react";
import { Power } from "lucide-react";

import { os } from "@/lib/os-store";

import styles from "./off-screen.module.css";

/** The computer is off: a black screen and a single button to turn it back on. */
export function OffScreen() {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => btn.current?.focus({ preventScroll: true }), []);
  return (
    <div className={styles.off}>
      <button ref={btn} type="button" className={styles.power} onClick={() => os.powerOn()} aria-label="Turn on the computer">
        <Power aria-hidden />
      </button>
      <p aria-hidden="true">Turn on</p>
    </div>
  );
}
