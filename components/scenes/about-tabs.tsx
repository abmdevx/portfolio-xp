"use client";

import Image from "next/image";

import { HighlightedText } from "@/components/os/highlighted-text";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { aboutFacts, aboutStack, bioHighlights, learningTracks } from "@/data/about";
import { profile } from "@/data/profile";
import { useBeat } from "@/hooks/use-beat";

import styles from "./about.module.css";

/** One sentence per paragraph; the first reads as the lead. */
const paragraphs = profile.bio.split(/(?<=\.)\s+/);
const TABS = ["general", "exploring"] as const;

export function AboutTabs() {
  const [beat, setBeat] = useBeat("about");

  return (
    <Tabs value={TABS[beat] ?? "general"} onValueChange={(v) => setBeat(Math.max(0, TABS.indexOf(v as (typeof TABS)[number])))} className={styles.tabs}>
      <TabsList aria-label="About me">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="exploring">Exploring</TabsTrigger>
      </TabsList>

      <TabsContent value="general" className={styles.panel}>
        <div className={styles.general}>
          <div className={styles.who}>
            <div className={styles.avatar}>
              <Image src="/me.jpg" alt="" width={240} height={240} className={styles.avatarImg} />
            </div>
            <dl className={styles.facts}>
              {aboutFacts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}:</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.story}>
            {paragraphs.map((p, i) => (
              <p key={p} className={i === 0 ? styles.lead : styles.para}>
                <HighlightedText text={p} phrases={bioHighlights} />
              </p>
            ))}
            <div className={styles.stack}>
              <h3 className="t-label">Core stack</h3>
              <ul>
                {aboutStack.main.map((s) => (
                  <li key={s}>
                    <Badge variant="default">{s}</Badge>
                  </li>
                ))}
              </ul>
              <h3 className="t-label">Also uses</h3>
              <ul>
                {aboutStack.alsoUses.map((s) => (
                  <li key={s}>
                    <Badge variant="outline">{s}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="exploring" className={styles.panel}>
        <ul className={styles.tracks}>
          {learningTracks.map((t) => (
            <li key={t.slug}>
              <Card className={styles.track}>
                <CardHeader>
                  <p className="t-label text-muted-foreground">{t.verb}</p>
                  <CardTitle className="text-base">{t.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className={styles.topics}>
                    {t.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </TabsContent>
    </Tabs>
  );
}
