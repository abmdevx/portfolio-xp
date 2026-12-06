import { DesktopIcons } from "@/components/os/desktop-icons";
import { SceneController } from "@/components/os/scene-controller";
import { Wallpaper } from "@/components/os/wallpaper";
import { Taskbar } from "@/components/layout/taskbar";
import { NekoGuide } from "@/components/neko/neko-guide";
import { About } from "@/components/scenes/about";
import { Contact } from "@/components/scenes/contact";
import { Experience } from "@/components/scenes/experience";
import { Hero } from "@/components/scenes/hero";
import { Projects } from "@/components/scenes/projects";
import { Skills } from "@/components/scenes/skills";
import { scenes, CLOSE_VH } from "@/data/scenes";
import { getProjects } from "@/lib/github";

import styles from "./page.module.css";

// Re-pull live GitHub metadata (last push, stars, live demo) at most once an hour.
export const revalidate = 3600;

// Scroll length of the pinned desktop, in screen heights (percent): every hold + the closing
// tails + one extra screen. Mirrors lib/scenes.ts so the page has the right height before JS runs.
const PIN_VH = Math.round((scenes.reduce((n, s) => n + s.hold, 0) + CLOSE_VH * (scenes.length - 1) + 1) * 100);
const FLOW_VH = Math.round((scenes[0].hold + 1) * 100);

export default async function Page() {
  const { projects } = await getProjects();

  return (
    <div style={{ "--track-pin": PIN_VH, "--track-flow": FLOW_VH } as React.CSSProperties}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Wallpaper />
      <DesktopIcons />
      <SceneController />
      <NekoGuide />
      <main id="main" tabIndex={-1} className={styles.main}>
        <Hero />
        <About />
        <Skills />
        <Projects projects={projects} />
        <Experience />
        <Contact />
      </main>
      <Taskbar />
    </div>
  );
}
