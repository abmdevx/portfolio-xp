import type { SectionId } from "./navigation";

/**
 * The scroll timeline of the pinned desktop. `hold` is how long a scene stays up, in screen
 * heights of scrolling; `steps` splits that hold into equal beats the scene reacts to
 * (About: 2 tabs, Skills: 4 groups, Projects: 13 folders + the activity monitor).
 */
export type SceneSpec = { id: SectionId; hold: number; steps?: number };

export const PROJECT_STEPS = 13 + 1;

export const scenes: readonly SceneSpec[] = [
  { id: "home", hold: 2.8 },
  { id: "about", hold: 1.8, steps: 2 },
  { id: "skills", hold: 2.2, steps: 4 },
  { id: "projects", hold: PROJECT_STEPS * 0.55, steps: PROJECT_STEPS },
  { id: "experience", hold: 1.6 },
  { id: "contact", hold: 1.4 },
];

/** How long (in screen heights) a window takes to open before its hold, and to close after it. */
export const OPEN_VH = 0.5;
export const CLOSE_VH = 0.5;
