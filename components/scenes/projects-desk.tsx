"use client";


import { useEffect, useRef } from "react";

import { IconActivity, IconFolder } from "@/components/os/xp-icons";
import { Reveal } from "@/components/os/reveal";
import { XpWindow } from "@/components/os/xp-window";
import type { Project } from "@/data/projects";
import { useBeat } from "@/hooks/use-beat";
import { useMode } from "@/lib/scene-store";
import { cn } from "@/lib/utils";

import { GithubActivity } from "./github-activity";
import { ProjectCode } from "./project-code";
import scene from "./scene.module.css";
import styles from "./projects.module.css";

/**
 * Pinned desktop: each scroll beat opens the next folder; the last beat is the activity monitor.
 * Elsewhere it behaves like a normal Explorer: pick a folder, read it, the graph sits below.
 */
export function ProjectsDesk({ projects }: { projects: Project[] }) {
  const [beat, setBeat] = useBeat("projects");
  const pinned = useMode() === "pin";
  const activityBeat = projects.length;
  const showingActivity = pinned && beat >= activityBeat;
  const current = Math.min(beat, projects.length - 1);

  // When the window is shorter than the list, keep the open folder in view (scrolls the list only)
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const ul = list.current;
    const row = ul?.querySelector<HTMLElement>("[aria-current]");
    const body = ul?.parentElement;
    if (!ul || !row || !body) return;
    const top = row.offsetTop - ul.offsetTop;
    if (top < body.scrollTop) body.scrollTop = top - 4;
    else if (top + row.offsetHeight > body.scrollTop + body.clientHeight) body.scrollTop = top + row.offsetHeight - body.clientHeight + 4;
  }, [beat, showingActivity]);

  const pick = (i: number) => {
    setBeat(i);
    // when stacked, the viewer is below the list: bring it into view
    if (!pinned) document.getElementById("project-viewer")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <>
      <Reveal className={cn(scene.pane, styles.left)}>
        <XpWindow
          title="My Projects"
          headingId="projects-title"
          icon={<IconFolder open />}
          next="experience"
          menu={["File", "Edit", "View", "Favorites"]}
          status={<span>{projects.length} folders</span>}
        >
          <ul ref={list} className={styles.list} aria-label="Project folders">
            {projects.map((p, i) => {
              const on = !showingActivity && i === current;
              return (
                <li key={p.repo}>
                  <button type="button" className={cn(styles.row, on && styles.rowOn)} aria-current={on ? "true" : undefined} onClick={() => pick(i)}>
                    <IconFolder code open={on} />
                    <span>{p.name}</span>
                  </button>
                </li>
              );
            })}
            {pinned ? (
              <li>
                <button type="button" className={cn(styles.row, showingActivity && styles.rowOn)} aria-current={showingActivity ? "true" : undefined} onClick={() => pick(activityBeat)}>
                  <IconActivity />
                  <span>GitHub activity</span>
                </button>
              </li>
            ) : null}
          </ul>
        </XpWindow>
      </Reveal>

      <Reveal className={cn(scene.pane, styles.right)} id="project-viewer">
        <div className={styles.stack}>
          {projects.map((p, i) => (
            <div key={p.repo} className={styles.slide} data-active={!showingActivity && i === current ? "" : undefined} hidden={!pinned && i !== current}>
              <ProjectCode project={p} hidden={showingActivity || i !== current} />
            </div>
          ))}
          <div className={styles.slide} data-active={showingActivity ? "" : undefined} hidden={false} data-extra={!pinned ? "" : undefined}>
            <XpWindow
              title="Task Manager — GitHub activity"
              icon={<IconActivity />}
              next="experience"
              menu={["File", "Options", "View", "Help"]}
            >
              <GithubActivity />
            </XpWindow>
          </div>
        </div>
      </Reveal>
    </>
  );
}
