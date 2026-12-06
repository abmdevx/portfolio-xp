import { IconComputer } from "@/components/os/xp-icons";
import { Reveal } from "@/components/os/reveal";
import { XpWindow } from "@/components/os/xp-window";
import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";

import scene from "./scene.module.css";
import styles from "./skills.module.css";
import { SkillsExplorer } from "./skills-explorer";

export function Skills() {
  return (
    <section id="skills" data-scene="skills" aria-labelledby="skills-title" className={cn(scene.scene, styles.skills)}>
      <Reveal className={scene.pane}>
        <XpWindow
          title="My Computer — Skills"
          headingId="skills-title"
          icon={<IconComputer />}
          next="projects"
          menu={["File", "Edit", "View", "Favorites", "Tools", "Help"]}
        >
          <SkillsExplorer groups={skillGroups} />
        </XpWindow>
      </Reveal>
    </section>
  );
}
