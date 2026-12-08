"use client";

import { useEffect, useRef } from "react";

import { Taskbar } from "@/components/layout/taskbar";
import type { AppId } from "@/lib/os-core";
import { os, useFocusId, useMobile, useScreen, useWins } from "@/lib/os-store";

import { resolveApp } from "./apps";
import styles from "./desktop.module.css";
import { DesktopIcons } from "./desktop-icons";
import { OsWindow } from "./os-window";
import { useProjects } from "./portfolio-context";
import { Wallpaper } from "./wallpaper";

const HASH_APPS: readonly AppId[] = ["about", "skills", "projects", "experience", "contact", "activity"];

/** The desktop: wallpaper, icons, every open window, and the taskbar. */
export function Desktop() {
  const screen = useScreen();
  const wins = useWins();
  const focusId = useFocusId();
  const mobile = useMobile();
  const projects = useProjects();
  const greeted = useRef(false);

  // On arrival, open what the URL asks for (/#projects), or else greet with the About window.
  useEffect(() => {
    if (screen !== "desktop" || greeted.current) return;
    greeted.current = true;
    const wanted = window.location.hash.slice(1) as AppId;
    if (HASH_APPS.includes(wanted)) os.open(wanted);
    else if (!os.get().mobile) os.open("about");
  }, [screen]);

  return (
    <div className={styles.desktop}>
      <Wallpaper />
      <DesktopIcons />
      <div className={styles.layer}>
        {wins.map((w) => {
          const view = resolveApp(w, projects);
          return view ? <OsWindow key={w.id} win={w} view={view} active={focusId === w.id && !w.min} mobile={mobile} /> : null;
        })}
      </div>
      <Taskbar />
    </div>
  );
}
