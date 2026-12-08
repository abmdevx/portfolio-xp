"use client";

import type { ReactNode } from "react";

import { AboutTabs } from "@/components/apps/about-tabs";
import { ContactBody } from "@/components/apps/contact-body";
import { ExperienceBody } from "@/components/apps/experience-body";
import { GithubActivity } from "@/components/apps/github-activity";
import { ProjectEditor, ProjectStatus } from "@/components/apps/project-code";
import { ProjectsExplorer } from "@/components/apps/projects-explorer";
import { SkillsExplorer } from "@/components/apps/skills-explorer";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import type { Project } from "@/data/projects";
import type { Win } from "@/lib/os-core";

import { IconActivity, IconCode, IconComputer, IconDoc, IconFolder, IconMessenger, IconUser } from "./xp-icons";

export type AppView = { title: string; icon: ReactNode; content: ReactNode; status?: ReactNode };

/** Just the title bar and taskbar text + icon (cheap: no content is built). */
export function appMeta(win: Win): { title: string; icon: ReactNode } {
  switch (win.app) {
    case "about":
      return { title: "About Me — Properties", icon: <IconUser /> };
    case "skills":
      return { title: "My Computer — Skills", icon: <IconComputer /> };
    case "projects":
      return { title: "My Projects", icon: <IconFolder open /> };
    case "project":
      return { title: `${win.param} — Code`, icon: <IconCode /> };
    case "experience":
      return { title: "Experience.rtf — WordPad", icon: <IconDoc /> };
    case "contact":
      return { title: "Messenger — Contact", icon: <IconMessenger /> };
    case "activity":
      return { title: "Task Manager — GitHub activity", icon: <IconActivity /> };
  }
}

/** The full window: title, icon, body and status bar. */
export function resolveApp(win: Win, projects: Project[]): AppView | null {
  const meta = appMeta(win);
  switch (win.app) {
    case "about":
      return { ...meta, content: <AboutTabs />, status: (<><span>Registered to: {profile.name}</span><span>{profile.location}</span></>) };
    case "skills":
      return { ...meta, content: <SkillsExplorer groups={skillGroups} /> };
    case "projects":
      return { ...meta, content: <ProjectsExplorer projects={projects} />, status: <span>{projects.length} folders</span> };
    case "project": {
      const p = projects.find((x) => x.repo === win.param);
      return p ? { ...meta, title: `${p.repo} — Code`, content: <ProjectEditor project={p} />, status: <ProjectStatus project={p} /> } : null;
    }
    case "experience":
      return { ...meta, content: <ExperienceBody />, status: <span>2 positions</span> };
    case "contact":
      return { ...meta, content: <ContactBody />, status: <span>{profile.availability} · {profile.location}</span> };
    case "activity":
      return { ...meta, content: <GithubActivity /> };
  }
}
