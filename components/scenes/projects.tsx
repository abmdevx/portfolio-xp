import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

import scene from "./scene.module.css";
import styles from "./projects.module.css";
import { ProjectsDesk } from "./projects-desk";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" data-scene="projects" aria-labelledby="projects-title" className={cn(scene.scene, styles.projects)}>
      <ProjectsDesk projects={projects} />
    </section>
  );
}
