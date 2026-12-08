import { taskbarAction } from "./os-core";
import { os } from "./os-store";

/**
 * Point a window's minimise animation at its taskbar button: the window shrinks towards the button
 * (CSS reads --mx / --my) and, on restore, grows back out of it.
 */
export function aimAtTaskbar(id: string) {
  const win = document.querySelector<HTMLElement>(`[data-win="${id}"]`);
  const task = document.querySelector<HTMLElement>(`[data-task="${id}"]`);
  if (!win || !task) return;
  const w = win.getBoundingClientRect();
  const t = task.getBoundingClientRect();
  win.style.setProperty("--mx", `${(t.left + t.width / 2 - (w.left + w.width / 2)).toFixed(1)}px`);
  win.style.setProperty("--my", `${(t.top + t.height / 2 - (w.top + w.height / 2)).toFixed(1)}px`);
}

export function minimizeAnimated(id: string) {
  aimAtTaskbar(id);
  os.minimize(id);
}

/** Show desktop: every window shrinks to its own taskbar button. */
export function showDesktopAnimated() {
  os.get().wins.forEach((w) => !w.min && aimAtTaskbar(w.id));
  os.showDesktop();
}

/** A click on a taskbar button, behaving as XP does. */
export function taskbarClick(id: string) {
  const action = taskbarAction(os.get(), id);
  if (action === "minimize") minimizeAnimated(id);
  else if (action === "restore" || action === "focus") os.focus(id);
}
