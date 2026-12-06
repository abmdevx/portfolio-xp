import { profile } from "@/data/profile";

import { LocalTime } from "./local-time";

/** The tray clock shows Faisalabad time (hover for the place). */
export function Clock({ className }: { className?: string }) {
  return (
    <span className={className} title={`Local time in ${profile.location}`}>
      <LocalTime timeZone={profile.timeZone} hour12 />
    </span>
  );
}
