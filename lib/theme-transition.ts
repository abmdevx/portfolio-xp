import { flushSync } from "react-dom";

/**
 * Circular "spreading" theme switch built on the View Transitions API.
 *
 *  1. `document.startViewTransition()` snapshots the page in its current theme.
 *  2. `update()` flips the theme synchronously (inside `flushSync`) so the *new* snapshot is the
 *     new theme.
 *  3. Once the pseudo-elements exist we animate a `clip-path` circle on
 *     `::view-transition-new(root)` from the button's centre out to the FARTHEST viewport corner,
 *     so the new theme always covers the whole viewport, wherever the button sits.
 *
 * The same code runs light → dark and dark → light. `::view-transition-new(root)` is painted on
 * top of `::view-transition-old(root)` (see globals.css), so in both directions the incoming theme
 * is the one that spreads.
 *
 * Browsers without the API, and visitors who prefer reduced motion, get an instant swap.
 */
export const THEME_TRANSITION_MS = 750;
const EASING = "cubic-bezier(0.65, 0, 0.35, 1)";

type Origin = { x: number; y: number };

/** Radius of the smallest circle centred on `origin` that covers the whole viewport. */
export function coverRadius(origin: Origin, viewport: { width: number; height: number }) {
  return Math.hypot(
    Math.max(origin.x, viewport.width - origin.x),
    Math.max(origin.y, viewport.height - origin.y)
  );
}

export async function runThemeTransition(trigger: HTMLElement | null, update: () => void) {
  const canAnimate =
    trigger !== null &&
    typeof document.startViewTransition === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!canAnimate) {
    update();
    return;
  }

  const rect = trigger.getBoundingClientRect();
  const origin: Origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  const radius = coverRadius(origin, { width: window.innerWidth, height: window.innerHeight });

  const transition = document.startViewTransition(() => {
    flushSync(update);
  });

  try {
    await transition.ready;
  } catch {
    return; // skipped, e.g. another transition started on top of this one
  }

  document.documentElement.animate(
    {
      clipPath: [
        `circle(0px at ${origin.x}px ${origin.y}px)`,
        `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
      ],
    },
    {
      duration: THEME_TRANSITION_MS,
      easing: EASING,
      pseudoElement: "::view-transition-new(root)",
    }
  );
}
