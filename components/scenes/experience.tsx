import { IconDoc } from "@/components/os/xp-icons";
import { Reveal } from "@/components/os/reveal";
import { XpWindow } from "@/components/os/xp-window";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/data/experience";
import { cn } from "@/lib/utils";

import styles from "./experience.module.css";
import scene from "./scene.module.css";

export function Experience() {
  return (
    <section id="experience" data-scene="experience" aria-labelledby="experience-title" className={cn(scene.scene, styles.experience)}>
      <Reveal className={scene.pane}>
        <XpWindow
          title="Experience.rtf — WordPad"
          headingId="experience-title"
          icon={<IconDoc />}
          next="contact"
          menu={["File", "Edit", "View", "Insert", "Format", "Help"]}
          status={<span>{experience.length} positions</span>}
        >
          <div className={styles.sheet}>
            <ol className={styles.list}>
              {experience.map((job) => (
                <li key={job.id} className={styles.job}>
                  <p className={cn("t-label", styles.when)}>{job.duration}</p>
                  <h3 className={cn("t-title", styles.company)}>{job.company}</h3>
                  <p className={cn("t-heading", styles.role)}>{job.role}</p>
                  <ul className={styles.points}>
                    {job.description.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <ul className={styles.tech} aria-label="Technologies and skills">
                    {job.tech.map((t) => (
                      <li key={t}>
                        <Badge variant="outline">{t}</Badge>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </XpWindow>
      </Reveal>
    </section>
  );
}
