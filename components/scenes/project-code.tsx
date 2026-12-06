import { ArrowUpRight, Star } from "lucide-react";

import { GithubIcon } from "@/components/os/brand-icons";
import { IconCode } from "@/components/os/xp-icons";
import { XpWindow } from "@/components/os/xp-window";
import type { Project } from "@/data/projects";
import { formatDate } from "@/lib/format";

import styles from "./project-code.module.css";

/**
 * One project, shown the way it would appear in an editor: a README with line numbers.
 * (The window chrome is Luna; the editor inside is dark, as editors are.)
 */
export function ProjectCode({ project, headingId, hidden }: { project: Project; headingId?: string; hidden?: boolean }) {
  return (
    <XpWindow
      title={`${project.repo} — Code`}
      headingId={headingId}
      icon={<IconCode />}
      next="experience"
      menu={["File", "Edit", "Selection", "View", "Go", "Run", "Terminal", "Help"]}
      bodyClassName={styles.body}
      status={
        <>
          <span>{project.language}</span>
          <span>Updated {formatDate(project.updated)}</span>
          {project.stars ? (
            <span className={styles.stars}>
              <Star aria-hidden /> {project.stars}
              <span className="sr-only"> stars</span>
            </span>
          ) : null}
          <span>{project.kind}</span>
        </>
      }
    >
      <div className={styles.ide} aria-hidden={hidden || undefined}>
        <div className={styles.tabs} aria-hidden="true">
          <span className={styles.tabOn}>README.md</span>
          <span>package.json</span>
        </div>
        <ol className={styles.code}>
          <li><span className={styles.h1}># {project.name}</span></li>
          <li />
          <li><span className={styles.quote}>&gt; {project.summary}</span></li>
          <li />
          <li><span className={styles.h2}>## Highlights</span></li>
          {project.highlights.map((h) => (
            <li key={h}>
              <span className={styles.bullet}>- </span>
              {h}
            </li>
          ))}
          <li />
          <li><span className={styles.h2}>## Stack</span></li>
          <li className={styles.tech}>
            {project.tech.map((t) => (
              <code key={t}>{t}</code>
            ))}
          </li>
          <li />
          <li><span className={styles.h2}>## Links</span></li>
          <li className={styles.links}>
            <a href={project.github} target="_blank" rel="noreferrer noopener">
              <GithubIcon /> View the code <ArrowUpRight aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            {project.live ? (
              <a href={project.live} target="_blank" rel="noreferrer noopener">
                Live demo <ArrowUpRight aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
          </li>
        </ol>
      </div>
    </XpWindow>
  );
}
