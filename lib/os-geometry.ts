/**
 * Pure window geometry: where a window opens, how far it may be dragged, how resizing behaves.
 * Kept free of React and the DOM so it can be unit-tested.
 */
export type Area = { w: number; h: number };
export type Rect = { x: number; y: number; w: number; h: number };
export type Dir = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

/** Width reserved on the left for the desktop icon column. */
export const ICON_COL = 116;
export const MIN_W = 300;
export const MIN_H = 200;
/** How much of a window must stay on screen when dragging. */
const KEEP = 90;

/** Where window number `n` (0-based, counting open windows) opens: a gentle cascade. */
export function initialRect(size: { w: number; h: number }, n: number, area: Area): Rect {
  const w = Math.max(MIN_W, Math.min(size.w, area.w - ICON_COL - 24));
  const h = Math.max(MIN_H, Math.min(size.h, area.h - 24));
  const step = (n % 6) * 28;
  let x = ICON_COL + 8 + step;
  let y = 12 + step;
  x = Math.max(8, Math.min(x, area.w - w - 8));
  y = Math.max(8, Math.min(y, area.h - h - 8));
  return { x, y, w, h };
}

/** Keep a dragged window reachable: its title bar can never leave the screen. */
export function clampPos(x: number, y: number, w: number, area: Area): { x: number; y: number } {
  return {
    x: Math.max(-(w - KEEP), Math.min(x, area.w - KEEP)),
    y: Math.max(0, Math.min(y, area.h - 32)),
  };
}

/** Apply a resize drag of (dx, dy) from `dir`, honouring minimum sizes and the top edge. */
export function resizeRect(r: Rect, dir: Dir, dx: number, dy: number, min = { w: MIN_W, h: MIN_H }): Rect {
  let { x, y, w, h } = r;
  if (dir.includes("e")) w = Math.max(min.w, r.w + dx);
  if (dir.includes("s")) h = Math.max(min.h, r.h + dy);
  if (dir.includes("w")) {
    w = Math.max(min.w, r.w - dx);
    x = r.x + (r.w - w);
  }
  if (dir.includes("n")) {
    h = Math.max(min.h, r.h - dy);
    y = r.y + (r.h - h);
    if (y < 0) {
      h += y;
      y = 0;
    }
  }
  return { x, y, w, h };
}

/** After the screen changes size, pull every window back into view and shrink it if it no longer fits. */
export function fitRect(r: Rect, area: Area): Rect {
  const w = Math.max(MIN_W, Math.min(r.w, area.w - 8));
  const h = Math.max(MIN_H, Math.min(r.h, area.h - 8));
  const x = Math.max(-(w - KEEP), Math.min(r.x, area.w - Math.min(w, KEEP + 40)));
  const y = Math.max(0, Math.min(r.y, area.h - Math.min(h, 40)));
  return { x, y, w, h };
}
