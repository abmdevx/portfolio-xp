"use client";

import * as React from "react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

import { useNeko } from "./neko-provider";
import styles from "./yarn-ball.module.css";

/**
 * A ball of yarn you can drag. While it moves, the cat is steered towards the pointer, so you can
 * lead it across the whole page. Let go and the yarn rolls home, with the cat in pursuit.
 *
 * A tap, or Enter / Space on the keyboard, throws the yarn to a random spot instead.
 */
export function YarnBall({ className }: { className?: string }) {
  const { summon, awake, available } = useNeko();
  const ref = React.useRef<HTMLButtonElement>(null);
  const drag = React.useRef<{ id: number; sx: number; sy: number; moved: boolean } | null>(null);
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  const [dragging, setDragging] = React.useState(false);
  const [plays, setPlays] = React.useState(0);

  const napping = !available || !awake;

  const nap = () =>
    toast("The cat is napping", {
      description: available
        ? "Wake it with the paw button in the header, then try again."
        : "Reduced motion is on, so the cat stays home.",
    });

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, moved: false };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
    setOffset({ x: dx, y: dy });
    if (d.moved && !napping) summon({ x: e.clientX, y: e.clientY }, { force: true });
  };

  /** Throw the yarn to a random spot; the cat runs after it, then follows it back home. */
  const throwYarn = () => {
    if (napping) return nap();
    const x = 40 + Math.random() * (window.innerWidth - 80);
    const y = 80 + Math.random() * (window.innerHeight - 160);
    summon({ x, y }, { force: true });
    setPlays((n) => n + 1);
    window.setTimeout(() => ref.current && summon(ref.current, { force: true }), 1800);
  };

  const end = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    setDragging(false);
    setOffset({ x: 0, y: 0 }); // the CSS transition rolls the yarn home
    if (!d.moved) return throwYarn(); // a tap
    if (napping) return nap();
    setPlays((n) => n + 1);
    // after the drop, the cat chases the yarn all the way home
    window.setTimeout(() => ref.current && summon(ref.current, { force: true }), 450);
  };

  /** Enter / Space fire a click with `detail === 0`; real pointer clicks were handled above. */
  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0) throwYarn();
  };

  return (
    <div className={cn(styles.wrap, className)}>
      <button
        ref={ref}
        type="button"
        className={styles.ball}
        data-dragging={dragging || undefined}
        style={{ transform: `translate(${offset.x}px, ${offset.y}px) rotate(${(offset.x + offset.y) * 0.9}deg)` }}
        aria-label="Yarn ball. Drag it to lead the cat, or press Enter to throw it."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={end}
        onPointerCancel={end}
        onClick={onClick}
      >
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="44" className={styles.body} />
          <g className={styles.strands}>
            <path d="M14 38c22 14 50 14 72 0" />
            <path d="M10 54c24 16 56 16 80 0" />
            <path d="M18 72c20 10 44 10 64 0" />
            <path d="M30 14c-6 24 -4 52 4 74" />
            <path d="M54 8c8 24 8 56 -2 84" />
            <path d="M76 18c-2 22 0 46 8 62" />
          </g>
          <path className={styles.tail} d="M88 62c10 8 4 22 -10 24s-26 6 -40 -2" />
        </svg>
      </button>
      <p className={styles.caption} aria-live="polite">
        {plays === 0 ? "drag me, the cat will follow" : `${plays} ${plays === 1 ? "game" : "games"} of fetch`}
      </p>
    </div>
  );
}
