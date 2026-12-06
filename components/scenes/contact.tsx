import { MapPin } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/os/brand-icons";
import { Reveal } from "@/components/os/reveal";
import { IconMessenger } from "@/components/os/xp-icons";
import { XpWindow } from "@/components/os/xp-window";
import { YarnBall } from "@/components/neko/yarn-ball";
import { Badge } from "@/components/ui/badge";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

import { ContactActions } from "./contact-actions";
import styles from "./contact.module.css";
import scene from "./scene.module.css";

const buddies = [
  { name: "Email", handle: profile.email, href: profile.socials.email, Icon: null },
  { name: "GitHub", handle: `@${profile.githubUsername}`, href: profile.socials.github, Icon: GithubIcon },
  { name: "LinkedIn", handle: "abdullah-bin-mughira", href: profile.socials.linkedin, Icon: LinkedinIcon },
] as const;

export function Contact() {
  return (
    <section id="contact" data-scene="contact" aria-labelledby="contact-title" className={cn(scene.scene, styles.contact)}>
      <Reveal className={scene.pane}>
        <XpWindow
          title="Messenger — Contact"
          headingId="contact-title"
          icon={<IconMessenger />}
          next="home"
          closeLabel="Close window and return to the start"
          menu={["File", "Contacts", "Actions", "Tools", "Help"]}
          status={
            <>
              <span className={styles.online}>● {profile.availability}</span>
              <span>
                <MapPin aria-hidden className={styles.pin} /> {profile.location}
              </span>
            </>
          }
        >
          <div className={styles.grid}>
            <div className={styles.main}>
              <Badge variant="green">{profile.availability}</Badge>
              <h3 className={cn("t-title", styles.headline)}>Have a project in mind? Let&apos;s build something together.</h3>
              <p className={cn("t-body", styles.lead)}>
                No forms, no fuss. Write to me directly. Email is fastest, and I&apos;m always happy to chat about internships, junior roles or an idea
                you&apos;d like to sketch out.
              </p>
              <a className={styles.email} href={profile.socials.email}>
                {profile.email}
              </a>
              <ContactActions />
            </div>

            <aside className={styles.side} aria-label="Ways to reach me">
              <h3 className={styles.sideHead}>Online ({buddies.length})</h3>
              <ul className={styles.buddies}>
                {buddies.map(({ name, handle, href, Icon }) => (
                  <li key={name}>
                    <a href={href} {...(name === "Email" ? {} : { target: "_blank", rel: "noreferrer noopener" })}>
                      <span className={styles.status} aria-hidden="true" />
                      <span className={styles.avatar} aria-hidden="true">
                        {Icon ? <Icon /> : <span>@</span>}
                      </span>
                      <span className={styles.who}>
                        <b>{name}</b>
                        <span>{handle}</span>
                      </span>
                      {name === "Email" ? null : <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  </li>
                ))}
              </ul>
              <div className={styles.cat}>
                <h3 className={styles.sideHead}>Cat corner</h3>
                <YarnBall />
              </div>
            </aside>
          </div>
        </XpWindow>
      </Reveal>
    </section>
  );
}
