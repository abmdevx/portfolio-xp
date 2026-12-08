"use client";

import { useSyncExternalStore } from "react";

import * as core from "./os-core";
import type { AppId, OsState, Screen, Win } from "./os-core";

let state: OsState = core.initialState;
const listeners = new Set<() => void>();

function set(next: OsState) {
  if (next === state) return;
  state = next;
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** Every way the UI can change the computer. Each one is a pure function from lib/os-core.ts. */
export const os = {
  get: () => state,
  powerOn: () => set(core.powerOn(state)),
  bootDone: () => set(core.bootDone(state)),
  irisStart: (x: number, y: number) => set(core.irisStart(state, x, y)),
  loggedIn: () => set(core.loggedIn(state)),
  logOff: () => set(core.logOff(state)),
  logOffDone: () => set(core.logOffDone(state)),
  shutdown: () => set(core.shutdown(state)),
  shutdownDone: () => set(core.shutdownDone(state)),
  open: (app: AppId, param?: string) => set(core.openApp(state, app, param)),
  close: (id: string) => set(core.closeWin(state, id)),
  focus: (id: string) => set(core.focusWin(state, id)),
  minimize: (id: string) => set(core.minimizeWin(state, id)),
  toggleMax: (id: string) => set(core.toggleMax(state, id)),
  move: (id: string, x: number, y: number) => set(core.moveWin(state, id, x, y)),
  resize: (id: string, r: { x: number; y: number; w: number; h: number }) => set(core.resizeWinTo(state, id, r)),
  showDesktop: () => set(core.showDesktop(state)),
  setArea: (w: number, h: number, mobile: boolean) => set(core.setArea(state, { w, h }, mobile)),
};

export const useScreen = (): Screen => useSyncExternalStore(subscribe, () => state.screen, () => "boot" as Screen);
export const useWins = (): readonly Win[] => useSyncExternalStore(subscribe, () => state.wins, () => state.wins);
export const useFocusId = (): string | null => useSyncExternalStore(subscribe, () => state.focus, () => null);
export const useMobile = (): boolean => useSyncExternalStore(subscribe, () => state.mobile, () => false);
export const useIris = () => useSyncExternalStore(subscribe, () => state.iris, () => null);
