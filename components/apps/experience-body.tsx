import { Badge } from "@/components/ui/badge";
import { experience } from "@/data/experience";
import { cn } from "@/lib/utils";

import styles from "./experience.module.css";

/** The résumé, laid out as a WordPad document. */
export function ExperienceBody() {
  return (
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
  );
}
