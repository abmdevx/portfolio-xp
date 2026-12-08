"use client";

import { useEffect } from "react";

import { os, useIris, useScreen } from "@/lib/os-store";
import type { Project } from "@/data/projects";

import { BootScreen } from "./boot-screen";
import { Desktop } from "./desktop";
import { LoginScreen } from "./login-screen";
import { OffScreen } from "./off-screen";
import { ProjectsProvider } from "./portfolio-context";
import { ProgressScreen } from "./progress-screen";

/** Keeps the store's idea of the desktop area (screen minus taskbar) and the phone flag current. */
function useDesktopArea() {
  useEffect(() => {
    const measure = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      os.setArea(window.innerWidth, Math.max(240, window.innerHeight - 2.5 * rem), window.innerWidth < 768);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
}

/** The whole computer: picks the screen for the current power / session state. */
export function OsShell({ projects }: { projects: Project[] }) {
  const screen = useScreen();
  const iris = useIris();
  useDesktopArea();

  // The desktop waits underneath the login screen while the iris reveals it.
  const showDesktop = screen === "desktop" || (screen === "login" && iris !== null);

  return (
    <ProjectsProvider value={projects}>
      {showDesktop ? <Desktop /> : null}
      {screen === "off" ? <OffScreen /> : null}
      {screen === "boot" ? <BootScreen /> : null}
      {screen === "login" ? <LoginScreen /> : null}
      {screen === "logoff" ? <ProgressScreen kind="logoff" /> : null}
      {screen === "shutdown" ? <ProgressScreen kind="shutdown" /> : null}
    </ProjectsProvider>
  );
}
