import type { SectionId } from "@/data/navigation";
import { scenes } from "@/data/scenes";

import { stepOffset } from "./scenes";
import { sceneStore } from "./scene-store";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Bring a section into view. On the pinned desktop the sections are not in the document flow, so
 * we scroll to the point of the timeline where that scene is held. Elsewhere it is a normal anchor.
 */
export function scrollToScene(id: SectionId, opts?: { instant?: boolean }) {
  const behavior: ScrollBehavior = opts?.instant || reduced() ? "auto" : "smooth";
  if (sceneStore.get().mode === "pin") {
    window.scrollTo({ top: stepOffset(scenes, id, window.innerHeight), behavior });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (id === "home") window.scrollTo({ top: 0, behavior });
  else el.scrollIntoView({ behavior });
}

/** Jump to one beat of a pinned scene (e.g. open a particular project). */
export function scrollToStep(id: SectionId, step: number) {
  window.scrollTo({
    top: stepOffset(scenes, id, window.innerHeight, step),
    behavior: reduced() ? "auto" : "smooth",
  });
}
