import { Minus, Square } from "lucide-react";

import type { SectionId } from "@/data/navigation";
import { cn } from "@/lib/utils";

import { WindowClose } from "./window-close";
import styles from "./xp-window.module.css";

/**
 * A Luna-style window. The title is a real heading. Minimise / maximise are pure decoration;
 * the close button is genuine and moves on to `next`.
 */
export function XpWindow({
  title,
  headingId,
  icon,
  next,
  closeLabel = "Close window and continue to the next section",
  menu,
  status,
  className,
  bodyClassName,
  children,
}: {
  title: string;
  headingId?: string;
  icon: React.ReactNode;
  next: SectionId;
  closeLabel?: string;
  /** Decorative menu bar items, e.g. ["File", "Edit", "View"]. */
  menu?: readonly string[];
  status?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn(styles.win, className)}>
      <div className={styles.bar}>
        <span className={styles.icon}>{icon}</span>
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
        <span className={styles.ctl}>
          <span className={styles.btn} aria-hidden="true">
            <Minus strokeWidth={3.5} />
          </span>
          <span className={styles.btn} aria-hidden="true">
            <Square strokeWidth={3} />
          </span>
          <WindowClose next={next} label={closeLabel} />
        </span>
      </div>
      {menu ? (
        <div className={styles.menu} aria-hidden="true">
          {menu.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      ) : null}
      <div className={cn(styles.body, bodyClassName)}>{children}</div>
      {status ? <div className={styles.status}>{status}</div> : null}
    </div>
  );
}
