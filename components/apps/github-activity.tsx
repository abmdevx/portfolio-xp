"use client";

import * as React from "react";
import { ExternalLink } from "lucide-react";
import { useTheme } from "next-themes";
import { GitHubCalendar } from "react-github-calendar";

import { GithubIcon } from "@/components/os/brand-icons";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { profile } from "@/data/profile";
import { useMounted } from "@/hooks/use-mounted";

import styles from "./github-activity.module.css";

/** Quiet XP blues by day, brightening towards the busiest days. */
const calendarTheme = {
  light: ["#e4e8f2", "#b8d1fa", "#7aa8f2", "#3d78e0", "#1646b3"],
  dark: ["#1a1f2e", "#1f3b6e", "#2d5fc4", "#5b8dff", "#a9c4ff"],
};

/** The calendar fetches client-side; if that ever throws, degrade to a plain link. */
class Boundary extends React.Component<{ children: React.ReactNode; fallback: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

const WEEKS = 53;
const MARGIN = 3;

export function GithubActivity() {
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();

  // Size the squares so the 53 weeks fill the window's full width (no sideways scrolling on any
  // screen that is wide enough; on very narrow ones the graph scrolls instead of shrinking to dust).
  const graphRef = React.useRef<HTMLDivElement>(null);
  const [block, setBlock] = React.useState(12);
  React.useEffect(() => {
    const el = graphRef.current;
    if (!el) return;
    const fit = () => {
      const usable = el.clientWidth - 16; // the graph's own padding + a little air
      setBlock(Math.max(7, Math.min(24, Math.floor(usable / WEEKS) - MARGIN)));
    };
    const ro = new ResizeObserver(fit); // reports once as soon as it starts observing
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fallback = (
    <p>
      The contribution graph is unavailable right now. You can still{" "}
      <a className="text-primary underline" href={profile.socials.github} target="_blank" rel="noreferrer noopener">
        see my activity on GitHub
      </a>
      .
    </p>
  );

  return (
    <div className={styles.wrap}>
      <div className={styles.head}>
        <p>
          A year of commits, one square per day, for <b>@{profile.githubUsername}</b>.
        </p>
        <Button asChild size="sm">
          <a href={profile.socials.github} target="_blank" rel="noreferrer noopener">
            <GithubIcon className="size-4" /> Open GitHub <ExternalLink aria-hidden />
          </a>
        </Button>
      </div>
      <div ref={graphRef} className={styles.graph} tabIndex={0} role="group" aria-label={`GitHub contribution graph for ${profile.githubUsername}`}>
        {mounted ? (
          <Boundary fallback={fallback}>
            <GitHubCalendar
              username={profile.githubUsername}
              colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
              theme={calendarTheme}
              blockSize={block}
              blockMargin={MARGIN}
              blockRadius={Math.max(2, Math.round(block / 5))}
              fontSize={block >= 14 ? 14 : 12}
              style={{ fontFamily: "inherit", color: "var(--win-text)" }}
              errorMessage="Graph unavailable right now."
              tooltips={{
                activity: {
                  text: (a) => `${a.count} contribution${a.count === 1 ? "" : "s"} on ${a.date}`,
                  placement: "top",
                  hoverRestMs: 120,
                },
              }}
            />
          </Boundary>
        ) : (
          <div className="grid gap-3" aria-hidden="true">
            <Skeleton className="h-28 w-full rounded-sm" />
            <Skeleton className="h-4 w-56 rounded-sm" />
          </div>
        )}
      </div>
    </div>
  );
}
