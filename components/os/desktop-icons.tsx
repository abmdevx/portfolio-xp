import type { SectionId } from "@/data/navigation";
import { navItems } from "@/data/navigation";

import styles from "./desktop-icons.module.css";
import { NavIcon } from "./xp-icons";
import { RecycleBin } from "./recycle-bin";
import { SceneLink } from "./scene-link";

const LABELS: Record<SectionId, string> = {
  home: "Welcome",
  about: "About Me",
  skills: "My Computer",
  projects: "My Projects",
  experience: "Experience",
  contact: "Messenger",
};

/**
 * Desktop shortcuts: a mouse convenience that mirrors the taskbar. They are hidden from assistive
 * tech and the tab order on purpose, because the taskbar already offers the same navigation.
 */
export function DesktopIcons() {
  return (
    <div className={styles.icons} aria-hidden="true">
      {navItems
        .filter((n) => n.id !== "home")
        .map((n) => (
          <SceneLink key={n.id} to={n.id} tabIndex={-1} className={styles.icon}>
            <NavIcon name={n.icon} />
            <span>{LABELS[n.id]}</span>
          </SceneLink>
        ))}
      <RecycleBin className={styles.icon} />
    </div>
  );
}
