"use client";

import * as React from "react";

const subscribe = (onTick: () => void) => {
  const id = window.setInterval(onTick, 15_000);
  return () => window.clearInterval(id);
};

/** Live clock in a given IANA zone. The server snapshot is a dash, so hydration always agrees. */
export function LocalTime({ timeZone, hour12 = false }: { timeZone: string; hour12?: boolean }) {
  const getSnapshot = React.useCallback(
    () =>
      new Intl.DateTimeFormat(hour12 ? "en-US" : "en-GB", {
        hour: hour12 ? "numeric" : "2-digit",
        minute: "2-digit",
        hour12,
        timeZone,
      }).format(new Date()),
    [timeZone, hour12]
  );
  const now = React.useSyncExternalStore(subscribe, getSnapshot, () => "--:--");
  return <time>{now}</time>;
}
