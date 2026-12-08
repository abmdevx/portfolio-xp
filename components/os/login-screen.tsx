"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { IconPower } from "./xp-icons";
import { profile } from "@/data/profile";
import { easeInOutCubic } from "@/lib/ease";
import { os } from "@/lib/os-store";

import styles from "./login-screen.module.css";
import { OsLogo } from "./os-logo";

const WELCOME_MS = 1000;
const IRIS_MS = 1100;

/**
 * The welcome screen. Clicking the account shows "Welcome…", then a circle opens from the avatar
 * and widens until it has swallowed the screen, revealing the desktop that was waiting underneath.
 */
export function LoginScreen() {
  const [phase, setPhase] = useState<"idle" | "welcome" | "iris">("idle");
  const layer = useRef<HTMLDivElement>(null);
  const tile = useRef<HTMLButtonElement>(null);
  const avatar = useRef<HTMLSpanElement>(null);
  const timers = useRef<{ t?: number; raf?: number }>({});

  useEffect(() => {
    tile.current?.focus({ preventScroll: true });
    const handles = timers.current;
    return () => {
      window.clearTimeout(handles.t);
      if (handles.raf) cancelAnimationFrame(handles.raf);
    };
  }, []);

  const logOn = () => {
    if (phase !== "idle") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase("welcome");
    timers.current.t = window.setTimeout(
      () => {
        if (reduced) return os.loggedIn();
        const el = layer.current;
        const a = avatar.current?.getBoundingClientRect();
        if (!el || !a) return os.loggedIn();
        const cx = a.left + a.width / 2;
        const cy = a.top + a.height / 2;
        const max = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy)) + 60;
        el.style.setProperty("--cx", `${cx}px`);
        el.style.setProperty("--cy", `${cy}px`);
        el.style.setProperty("--r", `${a.width / 2}px`);
        os.irisStart(cx, cy); // mounts the desktop underneath
        setPhase("iris");
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / IRIS_MS);
          el.style.setProperty("--r", `${(a.width / 2 + (max - a.width / 2) * easeInOutCubic(t)).toFixed(1)}px`);
          if (t < 1) timers.current.raf = requestAnimationFrame(step);
          else os.loggedIn();
        };
        timers.current.raf = requestAnimationFrame(step);
      },
      reduced ? 300 : WELCOME_MS
    );
  };

  return (
    <div ref={layer} className={styles.login} data-phase={phase}>
      <div className={styles.top} aria-hidden="true" />

      <div className={styles.mid}>
        <div className={styles.left}>
          <OsLogo />
          <p className={styles.begin} role="status" aria-live="polite">
            {phase === "idle" ? "To begin, click your user name" : "Welcome"}
          </p>
        </div>
        <div className={styles.divider} aria-hidden="true" />
        <div className={styles.right}>
          <button ref={tile} type="button" className={styles.user} onClick={logOn} disabled={phase !== "idle"} aria-label={`Log on as ${profile.name}`}>
            <span ref={avatar} className={styles.avatar}>
              <Image src="/me.jpg" alt="" width={240} height={240} priority className={styles.avatarImg} />
            </span>
            <span className={styles.who}>
              <b>{profile.name}</b>
              <span>React &amp; React Native developer</span>
              <small>{phase === "idle" ? "Click to log on" : "Loading your personal settings…"}</small>
            </span>
          </button>
        </div>
      </div>

      <div className={styles.bottom}>
        <button type="button" className={styles.off} onClick={() => os.shutdown()} disabled={phase !== "idle"}>
          <IconPower /> Turn off computer
        </button>
        <p>{profile.availability}</p>
      </div>

      <div className={styles.ring} aria-hidden="true" />
    </div>
  );
}
