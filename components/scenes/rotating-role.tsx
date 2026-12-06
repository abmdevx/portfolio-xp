import styles from "./rotating-role.module.css";

/** Cycles the titles with pure CSS. Screen readers get the full list once from the hidden text. */
export function RotatingRole({ titles }: { titles: readonly string[] }) {
  return (
    <span className={styles.root}>
      <span className="sr-only">{titles.join(", ")}</span>
      <span className={styles.stack} aria-hidden="true">
        {titles.map((t, i) => (
          <span key={t} className={styles.word} style={{ "--i": i, "--n": titles.length } as React.CSSProperties}>
            {t}
          </span>
        ))}
      </span>
    </span>
  );
}
