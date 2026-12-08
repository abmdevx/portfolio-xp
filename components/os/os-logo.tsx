import { cn } from "@/lib/utils";

import { IconStart } from "./xp-icons";
import styles from "./os-logo.module.css";

/**
 * The portfolio's own operating-system mark: the green orb, a wordmark and an edition line.
 * It borrows the *layout* of a classic boot/login splash, with original artwork and name.
 */
export function OsLogo({ size = "lg", className }: { size?: "sm" | "lg"; className?: string }) {
  return (
    <div className={cn(styles.logo, size === "sm" && styles.sm, className)}>
      <IconStart className={styles.orb} />
      <p className={styles.word}>
        <span>Abdullah</span>
        <b>xp</b>
      </p>
      <p className={styles.edition}>Portfolio Edition</p>
    </div>
  );
}
