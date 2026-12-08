"use client";

import * as React from "react";

import { useScreen } from "@/lib/os-store";

/**
 * Shared NekoCat state, plus the one thing the rest of the site needs from the cat: `summon()`.
 *
 * oneko.js only listens to `mousemove` on the document, so "calling" the cat means dispatching a
 * synthetic mousemove at the target. A real mouse always wins: we back off while someone is
 * steering, unless the caller passes `force`.
 */
export type SummonTarget = Element | { x: number; y: number } | null;

type NekoContextValue = {
  /** False when the visitor put the cat to sleep. */
  awake: boolean;
  /** False when reduced motion is requested (the cat is never loaded then). */
  available: boolean;
  /** The cat only roams while the desktop is on screen. */
  onDesktop: boolean;
  setAwake: (next: boolean) => void;
  summon: (target: SummonTarget, opts?: { force?: boolean }) => void;
};

const NekoContext = React.createContext<NekoContextValue | null>(null);

const STORAGE_KEY = "ab:neko-awake";
const REDUCED = "(prefers-reduced-motion: reduce)";
/** How long a real mouse keeps the cat's attention before programmatic summons are allowed again. */
const MOUSE_GRACE_MS = 2500;

// An in-memory copy keeps the toggle working where storage is blocked.
let memoryAwake: boolean | null = null;
const listeners = new Set<() => void>();

function readAwake(): boolean {
  if (memoryAwake !== null) return memoryAwake;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "0";
  } catch {
    return true;
  }
}
function subscribeAwake(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function NekoProvider({ children }: { children: React.ReactNode }) {
  // Browser-derived values go through external-store subscriptions, so the server and the first
  // client paint agree ("not available") and nothing mismatches during hydration.
  const available = React.useSyncExternalStore(
    subscribeMotion,
    () => !window.matchMedia(REDUCED).matches,
    () => false
  );
  const awake = React.useSyncExternalStore(subscribeAwake, readAwake, () => true);
  const onDesktop = useScreen() === "desktop";
  const lastRealMouse = React.useRef(0);

  React.useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") lastRealMouse.current = Date.now();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const setAwake = React.useCallback((next: boolean) => {
    memoryAwake = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    } catch {
      /* storage can be unavailable: the choice just won't persist */
    }
    listeners.forEach((cb) => cb());
  }, []);

  const summon = React.useCallback<NekoContextValue["summon"]>(
    (target, opts) => {
      if (!awake || !available || !onDesktop || !target) return;
      if (!opts?.force && Date.now() - lastRealMouse.current < MOUSE_GRACE_MS) return;

      let x: number;
      let y: number;
      if (target instanceof Element) {
        const r = target.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return; // hidden (e.g. a taskbar button on a phone)
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      } else {
        ({ x, y } = target);
      }
      x = Math.min(Math.max(x, 24), window.innerWidth - 24);
      y = Math.min(Math.max(y, 24), window.innerHeight - 24);
      document.dispatchEvent(new MouseEvent("mousemove", { clientX: x, clientY: y }));
    },
    [awake, available, onDesktop]
  );

  const value = React.useMemo(
    () => ({ awake, available, onDesktop, setAwake, summon }),
    [awake, available, onDesktop, setAwake, summon]
  );

  return <NekoContext.Provider value={value}>{children}</NekoContext.Provider>;
}

export function useNeko() {
  const ctx = React.useContext(NekoContext);
  if (!ctx) throw new Error("useNeko must be used inside <NekoProvider>");
  return ctx;
}
