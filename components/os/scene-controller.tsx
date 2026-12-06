"use client";

import { useEffect, useRef } from "react";

import { CLOSE_VH, scenes } from "@/data/scenes";
import { navItems, type SectionId } from "@/data/navigation";
import { evaluate, layoutScenes } from "@/lib/scenes";
import { sceneStore, type Mode } from "@/lib/scene-store";
import { scrollToScene } from "@/lib/scroll-nav";

import styles from "./scene-controller.module.css";

const IDS = navItems.map((n) => n.id) as readonly string[];

/**
 * The engine. Renders only the invisible element that gives the page its scroll length, and runs
 * one rAF-throttled scroll loop that writes CSS variables (never React state per frame):
 *   :root          --i1 / --i2   how far the avatar porthole has opened / widened
 *   [data-scene]   --open / --close / data-on   each window's state
 * It also picks the display mode (static / flow / pin) and keeps the taskbar's active section.
 */
export function SceneController() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 62rem) and (min-height: 30rem)");

    let mode: Mode = "static";
    let vh = window.innerHeight;
    let raf = 0;
    const els = new Map<SectionId, HTMLElement>();
    const last = new Map<string, string>();

    for (const s of scenes) {
      const el = document.querySelector<HTMLElement>(`[data-scene="${s.id}"]`);
      if (el) els.set(s.id, el);
    }

    const sizeTrack = () => {
      vh = window.innerHeight;
      const t = track.current;
      if (!t) return;
      if (mode === "pin") t.style.height = `${layoutScenes(scenes, vh).total + vh}px`;
      else if (mode === "flow") t.style.height = `${scenes[0].hold * vh + vh}px`;
      else t.style.height = "0px";
    };

    const set = (el: HTMLElement | Element, name: string, v: string) => (el as HTMLElement).style.setProperty(name, v);

    const frame = () => {
      raf = 0;
      const y = window.scrollY;

      if (mode === "static") {
        set(root, "--i1", "0");
        set(root, "--i2", "0");
        delete root.dataset.hero;
      } else {
        const f = evaluate(y, vh, scenes);
        set(root, "--i1", f.i1.toFixed(4));
        set(root, "--i2", f.i2.toFixed(4));
        root.dataset.hero = f.i2 >= 0.999 ? "done" : "live";

        if (mode === "pin") {
          for (const sc of f.scenes) {
            if (sc.id === "home") continue;
            const el = els.get(sc.id);
            if (!el) continue;
            const key = `${sc.open.toFixed(3)}|${sc.close.toFixed(3)}|${sc.on}`;
            if (last.get(sc.id) !== key) {
              last.set(sc.id, key);
              set(el, "--open", sc.open.toFixed(4));
              set(el, "--close", sc.close.toFixed(4));
              el.dataset.on = String(sc.on);
            }
            const spec = scenes.find((s) => s.id === sc.id);
            if (spec?.steps) sceneStore.setStep(sc.id, sc.step);
          }
          sceneStore.set({ active: f.active });
          return;
        }
      }

      // flow + static: the windows are in the normal flow, so the active section is simply
      // the last one whose top edge has passed the upper part of the screen
      let active: SectionId = "home";
      for (const s of scenes) {
        const el = els.get(s.id);
        if (el && s.id !== "home" && el.getBoundingClientRect().top <= vh * 0.45) active = s.id;
      }
      sceneStore.set({ active });
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const applyMode = () => {
      mode = reduce.matches ? "static" : wide.matches ? "pin" : "flow";
      root.classList.remove("pin", "flow", "static", "anim");
      root.classList.add(mode);
      if (mode !== "static") root.classList.add("anim");
      sceneStore.set({ mode });
      last.clear();
      sizeTrack();
      frame();
    };

    // keyboard users: focusing something inside a window that is not on screen brings it forward
    const onFocusIn = (e: FocusEvent) => {
      if (mode !== "pin") return;
      const scene = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-scene]");
      const id = scene?.dataset.scene as SectionId | undefined;
      if (!scene || !id || !IDS.includes(id)) return;
      const hidden = id === "home" ? root.dataset.hero === "done" : scene.dataset.on === "false";
      if (hidden) scrollToScene(id, { instant: true });
    };

    // editing the URL hash by hand (or the browser's back/forward) should still open that section
    const onHash = () => {
      const id = window.location.hash.slice(1);
      if (mode === "pin" && IDS.includes(id)) scrollToScene(id as SectionId);
    };

    const onResize = () => {
      sizeTrack();
      schedule();
    };

    reduce.addEventListener("change", applyMode);
    wide.addEventListener("change", applyMode);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("focusin", onFocusIn);
    window.addEventListener("hashchange", onHash);
    applyMode();

    // open straight onto a section when the URL names one (e.g. /#projects)
    const wanted = window.location.hash.slice(1);
    if (IDS.includes(wanted) && wanted !== "home") requestAnimationFrame(() => scrollToScene(wanted as SectionId, { instant: true }));

    return () => {
      reduce.removeEventListener("change", applyMode);
      wide.removeEventListener("change", applyMode);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("hashchange", onHash);
      if (raf) cancelAnimationFrame(raf);
      root.classList.remove("pin", "flow", "static", "anim");
    };
  }, []);

  return <div ref={track} className={styles.track} aria-hidden="true" data-close={CLOSE_VH} />;
}
