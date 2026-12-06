import { IconUser } from "@/components/os/xp-icons";
import { Reveal } from "@/components/os/reveal";
import { XpWindow } from "@/components/os/xp-window";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

import { AboutTabs } from "./about-tabs";
import styles from "./about.module.css";
import scene from "./scene.module.css";

export function About() {
  return (
    <section id="about" data-scene="about" aria-labelledby="about-title" className={cn(scene.scene, styles.about)}>
      <Reveal className={scene.pane}>
        <XpWindow
          title="About Me — Properties"
          headingId="about-title"
          icon={<IconUser />}
          next="skills"
          menu={["File", "Edit", "View", "Help"]}
          status={
            <>
              <span>Registered to: {profile.name}</span>
              <span>{profile.location}</span>
            </>
          }
        >
          <AboutTabs />
        </XpWindow>
      </Reveal>
    </section>
  );
}
