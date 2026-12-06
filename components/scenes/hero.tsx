import Image from "next/image";
import { ArrowDownRight, ChevronDown, Mail, MapPin } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/os/brand-icons";
import { LocalTime } from "@/components/os/local-time";
import { SceneLink } from "@/components/os/scene-link";
import { Button } from "@/components/ui/button";
import { aboutFacts } from "@/data/about";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

import styles from "./hero.module.css";
import { RotatingRole } from "./rotating-role";

/**
 * Home = the XP "Welcome" screen. On scroll, a circle opens on the avatar (phase 1), then that
 * circle widens until it has swallowed the whole screen and the desktop is revealed (phase 2).
 * Without JS, with reduced motion, it is simply a static welcome screen.
 */
export function Hero() {
  return (
    <section id="home" data-scene="home" aria-labelledby="home-title" className={styles.hero}>
      <div className={styles.plate}>
        <Image
          src="/me.jpg"
          alt={`Illustrated portrait of ${profile.name}`}
          width={900}
          height={900}
          sizes="(min-width: 64rem) 30rem, 80vw"
          priority
          className={styles.portrait}
        />
      </div>

      <div className={styles.welcome}>
        <div className={styles.topBar} aria-hidden="true" />

        <div className={styles.copy}>
          <p className={cn("t-label", styles.avail)}>
            <span className={styles.dot} aria-hidden="true" />
            {profile.availability}
          </p>
          <h1 id="home-title" className={cn("t-display", styles.name)}>
            {profile.name}
          </h1>
          <p className={cn("t-title", styles.role)}>
            <RotatingRole titles={profile.rotatingTitles} />
          </p>
          <p className={cn("t-body", styles.tagline)}>{profile.tagline}</p>

          <div className={styles.actions}>
            <Button asChild size="lg" variant="primary">
              <SceneLink to="projects">
                See my work <ArrowDownRight />
              </SceneLink>
            </Button>
            <Button asChild size="lg">
              <SceneLink to="contact">Say hello</SceneLink>
            </Button>
            {profile.resumeUrl ? (
              <Button asChild size="lg">
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer noopener">
                  Resume
                </a>
              </Button>
            ) : null}
            <span className={styles.socials}>
              <Button asChild variant="ghost" size="icon" className={styles.social}>
                <a href={profile.socials.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub profile (opens in a new tab)">
                  <GithubIcon className="size-5" />
                </a>
              </Button>
              <Button asChild variant="ghost" size="icon" className={styles.social}>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn profile (opens in a new tab)">
                  <LinkedinIcon className="size-5" />
                </a>
              </Button>
              <Button asChild variant="ghost" size="icon" className={styles.social}>
                <a href={profile.socials.email} aria-label={`Email ${profile.email}`}>
                  <Mail />
                </a>
              </Button>
            </span>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.cue} aria-hidden="true">
            To begin, scroll down <ChevronDown />
          </p>
          <dl className={styles.facts}>
            <div>
              <dt>
                <MapPin aria-hidden /> Based in
              </dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Local time</dt>
              <dd>
                <LocalTime timeZone={profile.timeZone} /> PKT
              </dd>
            </div>
            <div>
              <dt>{aboutFacts[0].label}</dt>
              <dd>{aboutFacts[0].value}</dd>
            </div>
            <div>
              <dt>{aboutFacts[1].label}</dt>
              <dd>{aboutFacts[1].value}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className={styles.ring} aria-hidden="true" />
    </section>
  );
}
