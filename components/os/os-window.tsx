"use client";

import { useEffect, useId, useRef } from "react";

import { clampPos, resizeRect, type Dir, type Rect } from "@/lib/os-geometry";
import { minimizeAnimated } from "@/lib/os-dom";
import type { Win } from "@/lib/os-core";
import { os } from "@/lib/os-store";
import { cn } from "@/lib/utils";

import type { AppView } from "./apps";
import styles from "./os-window.module.css";

const DIRS: Dir[] = ["n", "s", "e", "w", "ne", "nw", "se", "sw"];

type Gesture =
  | { kind: "move"; px: number; py: number; x: number; y: number }
  | { kind: "resize"; px: number; py: number; rect: Rect; dir: Dir };

/**
 * One window: Luna title bar, a real minimise / maximise / close, drag by the title bar, resize from
 * any edge or corner, double-click the title bar to maximise. Dragging writes straight to the DOM
 * and commits to the store on release, so React never re-renders mid-drag.
 */
export function OsWindow({ win, view, active, mobile }: { win: Win; view: AppView; active: boolean; mobile: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const live = useRef<Rect>({ x: win.x, y: win.y, w: win.w, h: win.h });
  const titleId = useId();
  const maxed = win.max || mobile;

  // a newly opened window takes keyboard focus
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);

  const area = () => os.get().area;

  const onBarDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || maxed || (e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    live.current = { x: win.x, y: win.y, w: win.w, h: win.h };
    gesture.current = { kind: "move", px: e.clientX, py: e.clientY, x: win.x, y: win.y };
  };
  const onResizeDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || maxed) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    live.current = { x: win.x, y: win.y, w: win.w, h: win.h };
    gesture.current = { kind: "resize", px: e.clientX, py: e.clientY, rect: { ...live.current }, dir: e.currentTarget.dataset.dir as Dir };
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    const el = ref.current;
    if (!g || !el) return;
    const dx = e.clientX - g.px;
    const dy = e.clientY - g.py;
    if (g.kind === "move") {
      const p = clampPos(g.x + dx, g.y + dy, win.w, area());
      live.current = { ...live.current, ...p };
      el.style.left = `${p.x}px`;
      el.style.top = `${p.y}px`;
    } else {
      const r = resizeRect(g.rect, g.dir, dx, dy);
      live.current = r;
      el.style.left = `${r.x}px`;
      el.style.top = `${r.y}px`;
      el.style.width = `${r.w}px`;
      el.style.height = `${r.h}px`;
    }
  };
  const onUp = () => {
    const g = gesture.current;
    if (!g) return;
    gesture.current = null;
    if (g.kind === "move") os.move(win.id, live.current.x, live.current.y);
    else os.resize(win.id, live.current);
  };

  return (
    <div
      ref={ref}
      className={cn(styles.win)}
      role="group"
      aria-labelledby={titleId}
      tabIndex={-1}
      data-win={win.id}
      data-app={win.app}
      data-active={active}
      data-max={maxed}
      data-min={win.min}
      data-mobile={mobile}
      aria-hidden={win.min || undefined}
      inert={win.min || undefined}
      style={maxed ? { zIndex: win.z } : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }}
      onPointerDownCapture={() => !active && os.focus(win.id)}
    >
      <div
        className={styles.bar}
        onPointerDown={onBarDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onDoubleClick={(e) => !mobile && !(e.target as HTMLElement).closest("button") && os.toggleMax(win.id)}
      >
        <span className={styles.icon}>{view.icon}</span>
        <h2 id={titleId} className={styles.title}>
          {view.title}
        </h2>
        <span className={styles.ctl}>
          {mobile ? null : (
            <>
              <button type="button" className={styles.btn} aria-label="Minimize" onClick={() => minimizeAnimated(win.id)}>
                <svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1" y="7" width="6" height="2" fill="currentColor" /></svg>
              </button>
              <button type="button" className={styles.btn} aria-label={win.max ? "Restore" : "Maximize"} onClick={() => os.toggleMax(win.id)}>
                {win.max ? (
                  <svg viewBox="0 0 10 10" aria-hidden="true">
                    <path d="M3 1h6v6H7M1 3h6v6H1z" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 10 10" aria-hidden="true">
                    <rect x="1" y="1" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                )}
              </button>
            </>
          )}
          <button type="button" className={cn(styles.btn, styles.close)} aria-label="Close" onClick={() => os.close(win.id)}>
            <svg viewBox="0 0 10 10" aria-hidden="true">
              <path d="m1.500 1.500 7 7m0-7-7 7" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" />
            </svg>
          </button>
        </span>
      </div>

      <div className={styles.body}>{view.content}</div>
      {view.status ? <div className={styles.status}>{view.status}</div> : null}

      {maxed
        ? null
        : DIRS.map((d) => (
            <div key={d} className={styles.rh} data-dir={d} onPointerDown={onResizeDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} />
          ))}
    </div>
  );
}
