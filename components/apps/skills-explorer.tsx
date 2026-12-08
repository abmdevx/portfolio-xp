"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, ChevronUp } from "lucide-react";

import { FileIcon, IconFolder } from "@/components/os/xp-icons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { SkillGroup } from "@/data/skills";
import { cn } from "@/lib/utils";

import styles from "./skills.module.css";

/** My Computer, as an Explorer: groups in the task pane, skills as file icons. */
export function SkillsExplorer({ groups }: { groups: SkillGroup[] }) {
  const [beat, setBeat] = React.useState(0);
  const group = groups[Math.min(beat, groups.length - 1)];
  const [picked, setPicked] = React.useState<{ group: string; name: string } | null>(null);

  const selected = picked && picked.group === group.id ? group.skills.find((s) => s.name === picked.name) : undefined;
  const total = groups.reduce((n, g) => n + g.skills.length, 0);

  return (
    <Tabs
      orientation="vertical"
      value={group.id}
      onValueChange={(v) => setBeat(Math.max(0, groups.findIndex((g) => g.id === v)))}
      className={styles.explorer}
    >
      <div className={styles.toolbar}>
        <button type="button" className={styles.nav} disabled={beat === 0} onClick={() => setBeat(beat - 1)}>
          <ArrowLeft aria-hidden /> Back
        </button>
        <button type="button" className={styles.nav} disabled={beat >= groups.length - 1} onClick={() => setBeat(beat + 1)} aria-label="Forward">
          <ArrowRight aria-hidden />
        </button>
        <span className={styles.nav} aria-hidden="true"><ChevronUp /></span>
        <span className={styles.address} aria-hidden="true">
          <b>Address</b>
          <span className={styles.path}>My Computer\Skills\{group.label}</span>
        </span>
      </div>

      <div className={styles.split}>
        <aside className={styles.pane}>
          <section className={styles.box}>
            <h3 className={styles.boxHead}>Skill groups</h3>
            <TabsList variant="task" aria-label="Skill groups">
              {groups.map((g) => (
                <TabsTrigger key={g.id} value={g.id} variant="task">
                  <IconFolder open={g.id === group.id} />
                  <span>
                    {g.label} <span className={styles.count}>({g.skills.length})</span>
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </section>
          <section className={styles.box}>
            <h3 className={styles.boxHead}>Details</h3>
            <div className={styles.details} aria-live="polite">
              {selected ? (
                <>
                  <b>{selected.name}</b>
                  <span>{selected.note}</span>
                </>
              ) : (
                <>
                  <b>{group.label}</b>
                  <span>{group.caption}</span>
                </>
              )}
            </div>
          </section>
        </aside>

        {groups.map((g) => (
          <TabsContent key={g.id} value={g.id} className={styles.files}>
            <ul className={styles.grid}>
              {g.skills.map((s) => {
                const on = picked?.group === g.id && picked.name === s.name;
                return (
                  <li key={s.name}>
                    <button
                      type="button"
                      className={cn(styles.file, on && styles.on)}
                      aria-pressed={on}
                      title={s.note}
                      onClick={() => setPicked(on ? null : { group: g.id, name: s.name })}
                    >
                      <FileIcon symbol={s.symbol} tone={g.tone} className={styles.fileIcon} />
                      <span>{s.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </TabsContent>
        ))}
      </div>

      <div className={styles.status}>
        <span>{group.skills.length} objects</span>
        <span>{selected ? selected.note : `${total} skills in total`}</span>
      </div>
    </Tabs>
  );
}
