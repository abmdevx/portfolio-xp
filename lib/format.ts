/** "2026-11-09" → "Nov 9, 2026". Pinned to en-US + UTC so server and client always agree. */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** 1 → "01", 12 → "12". Printed folio numbers. */
export function pad2(n: number) {
  return String(n).padStart(2, "0");
}
