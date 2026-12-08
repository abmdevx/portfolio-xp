import { fitRect, initialRect, type Area, type Rect, clampPos } from "./os-geometry";

/** The computer's power / session state. */
export type Screen = "off" | "boot" | "login" | "logoff" | "shutdown" | "desktop";

export type AppId = "about" | "skills" | "projects" | "project" | "experience" | "contact" | "activity";

export type Win = Rect & {
  /** Unique: the app id, or `project:<repo>` for project windows. */
  id: string;
  app: AppId;
  /** For `project`: the repo name. */
  param?: string;
  min: boolean;
  max: boolean;
  /** Stacking order; higher is on top. */
  z: number;
};

export type OsState = {
  screen: Screen;
  wins: readonly Win[];
  focus: string | null;
  z: number;
  /** The usable desktop area (the screen minus the taskbar). */
  area: Area;
  /** Phones: every window is maximised and cannot be dragged. */
  mobile: boolean;
  /** Where the login iris opens from (the avatar tile), if it is running. */
  iris: { x: number; y: number } | null;
};

export const APP_SIZES: Record<AppId, { w: number; h: number }> = {
  about: { w: 880, h: 560 },
  skills: { w: 920, h: 560 },
  projects: { w: 760, h: 520 },
  project: { w: 820, h: 560 },
  experience: { w: 900, h: 560 },
  contact: { w: 900, h: 520 },
  activity: { w: 900, h: 420 },
};

export const initialState: OsState = {
  screen: "boot",
  wins: [],
  focus: null,
  z: 1,
  area: { w: 1280, h: 680 },
  mobile: false,
  iris: null,
};

export const winId = (app: AppId, param?: string) => (app === "project" ? `project:${param}` : app);

/** The topmost window that is not minimised. */
export function topWindow(wins: readonly Win[]): Win | undefined {
  return wins.filter((w) => !w.min).sort((a, b) => b.z - a.z)[0];
}

const patch = (s: OsState, id: string, fn: (w: Win) => Win): OsState => ({
  ...s,
  wins: s.wins.map((w) => (w.id === id ? fn(w) : w)),
});

/**
 * A project window opens beside the My Projects folder window (so the other folders stay clickable)
 * when there is room for a usable editor there. Returns null to fall back to the normal cascade.
 */
export function projectRectBesideExplorer(s: OsState): Rect | null {
  const base = s.wins.find((w) => w.id === "projects" && !w.min && !w.max);
  if (!base) return null;
  const n = s.wins.filter((w) => w.app === "project").length % 4;
  const x = base.x + base.w + 10 + n * 26;
  const w = Math.min(APP_SIZES.project.w, s.area.w - x - 8);
  const y = Math.max(8, base.y + n * 26);
  const h = Math.min(APP_SIZES.project.h, s.area.h - y - 8);
  return w >= 420 && h >= 260 ? { x, y, w, h } : null;
}

/** Open an app, or if it is already open, restore it and bring it to the front. */
export function openApp(s: OsState, app: AppId, param?: string): OsState {
  const id = winId(app, param);
  const z = s.z + 1;
  if (s.wins.some((w) => w.id === id)) return { ...patch(s, id, (w) => ({ ...w, min: false, z })), z, focus: id };
  const rect = (app === "project" && projectRectBesideExplorer(s)) || initialRect(APP_SIZES[app], s.wins.length, s.area);
  const win: Win = { id, app, param, ...rect, min: false, max: false, z };
  return { ...s, wins: [...s.wins, win], z, focus: id };
}

export function closeWin(s: OsState, id: string): OsState {
  const wins = s.wins.filter((w) => w.id !== id);
  const next = s.focus === id ? topWindow(wins)?.id ?? null : s.focus;
  return { ...s, wins, focus: next };
}

export function focusWin(s: OsState, id: string): OsState {
  const w = s.wins.find((x) => x.id === id);
  if (!w || (s.focus === id && !w.min)) return s;
  const z = s.z + 1;
  return { ...patch(s, id, (x) => ({ ...x, min: false, z })), z, focus: id };
}

export function minimizeWin(s: OsState, id: string): OsState {
  const wins = s.wins.map((w) => (w.id === id ? { ...w, min: true } : w));
  const next = s.focus === id ? topWindow(wins)?.id ?? null : s.focus;
  return { ...s, wins, focus: next };
}

export function toggleMax(s: OsState, id: string): OsState {
  const z = s.z + 1;
  return { ...patch(s, id, (w) => ({ ...w, max: !w.max, min: false, z })), z, focus: id };
}

export function moveWin(s: OsState, id: string, x: number, y: number): OsState {
  return patch(s, id, (w) => ({ ...w, ...clampPos(x, y, w.w, s.area) }));
}

export function resizeWinTo(s: OsState, id: string, r: Rect): OsState {
  return patch(s, id, (w) => ({ ...w, ...r }));
}

/** What clicking a window's taskbar button should do, as XP does it. */
export function taskbarAction(s: OsState, id: string): "restore" | "minimize" | "focus" | "none" {
  const w = s.wins.find((x) => x.id === id);
  if (!w) return "none";
  if (w.min) return "restore";
  return s.focus === id ? "minimize" : "focus";
}

export function showDesktop(s: OsState): OsState {
  return { ...s, wins: s.wins.map((w) => ({ ...w, min: true })), focus: null };
}

export function setArea(s: OsState, area: Area, mobile: boolean): OsState {
  if (s.area.w === area.w && s.area.h === area.h && s.mobile === mobile) return s;
  return { ...s, area, mobile, wins: s.wins.map((w) => ({ ...w, ...fitRect(w, area) })) };
}

/* ---------- power / session flow ---------- */
export const powerOn = (s: OsState): OsState => (s.screen === "off" ? { ...s, screen: "boot" } : s);
export const bootDone = (s: OsState): OsState => (s.screen === "boot" ? { ...s, screen: "login" } : s);
export const irisStart = (s: OsState, x: number, y: number): OsState => (s.screen === "login" ? { ...s, iris: { x, y } } : s);
export const loggedIn = (s: OsState): OsState => (s.screen === "login" ? { ...s, screen: "desktop", iris: null } : s);
/** Log off ends the session (windows close) and returns to the login screen. */
export const logOff = (s: OsState): OsState => (s.screen === "desktop" ? { ...s, screen: "logoff" } : s);
export const logOffDone = (s: OsState): OsState => (s.screen === "logoff" ? { ...s, screen: "login", wins: [], focus: null, iris: null } : s);
/** Turn off is available from the desktop and from the login screen. */
export const shutdown = (s: OsState): OsState => (s.screen === "desktop" || s.screen === "login" ? { ...s, screen: "shutdown" } : s);
export const shutdownDone = (s: OsState): OsState => (s.screen === "shutdown" ? { ...s, screen: "off", wins: [], focus: null, iris: null } : s);
