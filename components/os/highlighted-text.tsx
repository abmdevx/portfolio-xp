import * as React from "react";

import styles from "./highlighted-text.module.css";

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Wraps every occurrence of the given phrases in a highlighter-pen <mark>. */
export function HighlightedText({ text, phrases }: { text: string; phrases: readonly string[] }) {
  if (phrases.length === 0) return <>{text}</>;
  const set = new Set(phrases);
  const parts = text.split(new RegExp(`(${phrases.map(escape).join("|")})`, "g"));
  return (
    <>
      {parts.map((part, i) =>
        set.has(part) ? (
          <mark key={i} className={styles.mark}>
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}
