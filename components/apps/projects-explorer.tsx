"use client";

import { useState } from "react";

import { IconFolder } from "@/components/os/xp-icons";
import type { Project } from "@/data/projects";
import { os } from "@/lib/os-store";
import { cn } from "@/lib/utils";

import styles from "./projects-explorer.module.css";

/** My Projects, as a folder window. Double-click (or press Enter on) a folder to open it in its own window. */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div className={styles.wrap}>
      <div className={styles.address} aria-hidden="true">
        <b>Address</b>
        <span>My Documents\Projects</span>
      </div>
      <ul className={styles.grid} aria-label="Project folders">
        {projects.map((p) => (
          <li key={p.repo}>
            <button
              type="button"
              className={cn(styles.folder, picked === p.repo && styles.on)}
              aria-pressed={picked === p.repo}
              title={`${p.kind}: double-click to open`}
              onClick={(e) => {
                setPicked(p.repo);
                // Enter / Space (detail 0) and touch taps open it straight away
                const touch = (e.nativeEvent as PointerEvent).pointerType === "touch";
                if (e.detail === 0 || touch) os.open("project", p.repo);
              }}
              onDoubleClick={() => os.open("project", p.repo)}
            >
              <IconFolder code className={styles.icon} />
              <span>{p.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.hint}>Double-click a folder to open the project.</p>
    </div>
  );
}
