"use client";

import { useEffect } from "react";

import { os } from "@/lib/os-store";

import styles from "./boot-screen.module.css";
import { OsLogo } from "./os-logo";

const BOOT_MS = 4200;
const BOOT_MS_REDUCED = 1400;

/** The black start-up splash. It ends by itself, or as soon as the visitor clicks or presses a key. */
export function BootScreen() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => os.bootDone(), reduced ? BOOT_MS_REDUCED : BOOT_MS);
    // allow skipping, but not in the first instant (so an accidental click does not skip the splash)
    let armed = false;
    const arm = window.setTimeout(() => (armed = true), 500);
    const skip = () => armed && os.bootDone();
    // click + keyup (not pointerdown/keydown): they fire after the browser has settled focus and
    // default actions, so the login tile that mounts next keeps keyboard focus and is not
    // activated by the very keypress that skipped the splash
    window.addEventListener("click", skip);
    window.addEventListener("keyup", skip);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(arm);
      window.removeEventListener("click", skip);
      window.removeEventListener("keyup", skip);
    };
  }, []);

  return (
    <div className={styles.boot} role="status" aria-live="polite" aria-label="Starting Abdullah XP">
      <div className={styles.center}>
        <OsLogo />
        <div className={styles.bar} aria-hidden="true">
          <span className={styles.blocks}>
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <p className={styles.copy}>Copyright © Abdullah Bin Mughira</p>
      <p className={styles.edition}>Portfolio Edition</p>
      <p className={styles.skip}>Click or press any key to skip</p>
    </div>
  );
}
