"use client";

import { useState } from "react";
import { ChevronLeft } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/os/brand-icons";
import { useProjects } from "@/components/os/portfolio-context";
import { IconActivity, IconComputer, IconDoc, IconFolder, IconKey, IconMessenger, IconPower, IconPrograms, IconUser } from "@/components/os/xp-icons";
import { profile } from "@/data/profile";
import type { AppId } from "@/lib/os-core";
import { os } from "@/lib/os-store";

import styles from "./start-menu.module.css";

const PINNED: { app: AppId; label: string; sub: string; icon: React.ReactNode }[] = [
  { app: "about", label: "About Me", sub: "Who I am", icon: <IconUser /> },
  { app: "skills", label: "My Computer", sub: "Skills", icon: <IconComputer /> },
  { app: "projects", label: "My Projects", sub: "Things I've built", icon: <IconFolder /> },
  { app: "experience", label: "Experience", sub: "Where I've worked", icon: <IconDoc /> },
  { app: "contact", label: "Messenger", sub: "Get in touch", icon: <IconMessenger /> },
  { app: "activity", label: "Task Manager", sub: "GitHub activity", icon: <IconActivity /> },
];

/** The Start menu: pinned programs, All Programs (every project), links, and the power buttons. */
export function StartMenu({ onDone }: { onDone: () => void }) {
  const projects = useProjects();
  const [all, setAll] = useState(false);

  const run = (fn: () => void) => () => {
    onDone();
    fn();
  };

  return (
    <div className={styles.menu}>
      <div className={styles.head}>
        <span className={styles.avatar} aria-hidden="true">ab</span>
        <b>{profile.name}</b>
      </div>

      <div className={styles.body}>
        <div className={styles.left}>
          {all ? (
            <>
              <button type="button" className={styles.back} onClick={() => setAll(false)}>
                <ChevronLeft aria-hidden /> Back
              </button>
              <ul className={styles.programs} aria-label="All programs: my projects">
                {projects.map((p) => (
                  <li key={p.repo}>
                    <button type="button" onClick={run(() => os.open("project", p.repo))}>
                      <IconFolder code />
                      <span>{p.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <ul className={styles.pinned}>
                {PINNED.map((i) => (
                  <li key={i.app}>
                    <button type="button" onClick={run(() => os.open(i.app))}>
                      {i.icon}
                      <span>
                        <b>{i.label}</b>
                        <small>{i.sub}</small>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" className={styles.all} onClick={() => setAll(true)}>
                <b>All Programs</b>
                <IconPrograms />
              </button>
            </>
          )}
        </div>

        <ul className={styles.right}>
          <li>
            <a href={profile.socials.github} target="_blank" rel="noreferrer noopener" onClick={onDone}>
              <GithubIcon /> GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer noopener" onClick={onDone}>
              <LinkedinIcon /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={profile.socials.email} onClick={onDone}>
              <span className={styles.at} aria-hidden="true">@</span> Email me
            </a>
          </li>
        </ul>
      </div>

      <div className={styles.foot}>
        <button type="button" onClick={run(() => os.logOff())}>
          <IconKey /> Log Off
        </button>
        <button type="button" onClick={run(() => os.shutdown())}>
          <IconPower /> Turn Off Computer
        </button>
      </div>
    </div>
  );
}
