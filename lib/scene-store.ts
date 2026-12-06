"use client";

import { useSyncExternalStore } from "react";

import type { SectionId } from "@/data/navigation";

/** static = plain stacked page · flow = intro animation + stacked windows · pin = full pinned desktop */
export type Mode = "static" | "flow" | "pin";

type State = { mode: Mode; active: SectionId; steps: Readonly<Record<string, number>> };

let state: State = { mode: "static", active: "home", steps: {} };
const listeners = new Set<() => void>();

export const sceneStore = {
  get: () => state,
  set(patch: Partial<State>) {
    const next = { ...state, ...patch };
    if (next.mode === state.mode && next.active === state.active && next.steps === state.steps) return;
    state = next;
    listeners.forEach((l) => l());
  },
  /** Cheap equality guard so the controller can call this every frame. */
  setStep(id: string, step: number) {
    if ((state.steps[id] ?? 0) === step) return;
    sceneStore.set({ steps: { ...state.steps, [id]: step } });
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

export const useActiveScene = () =>
  useSyncExternalStore(sceneStore.subscribe, () => state.active, () => "home" as SectionId);
export const useMode = () =>
  useSyncExternalStore(sceneStore.subscribe, () => state.mode, () => "static" as Mode);
export const useSceneStep = (id: string) =>
  useSyncExternalStore(sceneStore.subscribe, () => state.steps[id] ?? 0, () => 0);
