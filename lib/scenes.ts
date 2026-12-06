import type { SectionId } from "@/data/navigation";
import { CLOSE_VH, OPEN_VH, type SceneSpec } from "@/data/scenes";

export const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export type SceneFrame = {
  id: SectionId;
  /** 0 → 1 while the window opens (eased). */
  open: number;
  /** 0 → 1 while the window closes (eased). */
  close: number;
  /** 0 → 1 across the hold, linear. */
  hold: number;
  /** Which beat of the hold we are in. */
  step: number;
  /** Is the window on screen and interactive? */
  on: boolean;
};

export type Frame = {
  active: SectionId;
  scenes: SceneFrame[];
  /** Hero: porthole opens (0 → 1). */
  i1: number;
  /** Hero: porthole widens into the desktop (0 → 1). */
  i2: number;
};

/**
 * Scroll offsets (px) at which each scene's hold begins, and the total scroll length.
 * Every scene except the last owns a tail of CLOSE_VH during which it closes, and that tail is
 * exactly when the next scene opens, so the two windows swap places at the same moment.
 */
export function layoutScenes(specs: readonly SceneSpec[], vh: number) {
  const tops: number[] = [];
  let y = 0;
  specs.forEach((s, i) => {
    tops.push(y);
    y += s.hold * vh + (i === specs.length - 1 ? 0 : CLOSE_VH * vh);
  });
  return { tops, total: y };
}

/** Pure function of the scroll position: every scene's state at `y`. */
export function evaluate(y: number, vh: number, specs: readonly SceneSpec[]): Frame {
  const { tops } = layoutScenes(specs, vh);
  const open = OPEN_VH * vh;
  const close = CLOSE_VH * vh;
  let active = specs[0].id;

  const frames = specs.map((s, i): SceneFrame => {
    const top = tops[i];
    const len = s.hold * vh; // the stable part; the closing tail follows it
    const isFirst = i === 0;
    const isLast = i === specs.length - 1;
    const o = isFirst ? 1 : easeOutCubic(clamp01((y - (top - open)) / open));
    const c = isLast ? 0 : easeInOutCubic(clamp01((y - (top + len)) / close));
    const hold = clamp01((y - top) / len);
    const n = s.steps ?? 1;
    const step = Math.min(n - 1, Math.floor(hold * n));
    if (isFirst || y >= top - open * 0.5) active = s.id;
    return { id: s.id, open: o, close: c, hold, step, on: o > 0.01 && c < 0.99 };
  });

  const h = frames[0].hold;
  return {
    active,
    scenes: frames,
    i1: easeInOutCubic(clamp01(h / 0.42)),
    i2: easeInOutCubic(clamp01((h - 0.5) / 0.42)),
  };
}

/** Scroll position that lands in the middle of `step` of a scene (or its start when it has none). */
export function stepOffset(specs: readonly SceneSpec[], id: SectionId, vh: number, step?: number) {
  const { tops } = layoutScenes(specs, vh);
  const i = specs.findIndex((s) => s.id === id);
  const s = specs[i];
  if (i === 0 || step === undefined || !s.steps) return tops[i] + (i === 0 ? 0 : 2);
  return tops[i] + ((step + 0.5) / s.steps) * s.hold * vh;
}
