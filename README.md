# Abdullah Bin Mughira — Portfolio ("Log On")

A scroll-driven Windows XP desktop. Next.js 16 · React 19 · Tailwind v4 · shadcn/ui · Vaul · next-themes.
The font is the system UI stack (Tahoma / Segoe UI): no web font is downloaded.

## Run it
```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm start
npm run typecheck && npm run lint
```
Optional `.env.local`: `GITHUB_TOKEN=…` (see `.env.example`) lifts GitHub's anonymous rate limit for the
project metadata merge in `lib/github.ts` (ISR, hourly).

## The scroll story (desktop)
1. **Welcome screen.** Scrolling opens a circle on the avatar, then widens it until the desktop is revealed.
2. **About** (System Properties) → **Skills** (My Computer) → **Projects** (Explorer + code windows, one
   folder per scroll beat, then a GitHub activity "Task Manager") → **Experience** (WordPad) →
   **Contact** (Messenger). Each window restores from the taskbar when it opens and minimises back when it
   closes. The red ✕ really does "close" it by moving on to the next section.
3. Click anything to jump: taskbar buttons, desktop icons, Start menu, a project folder, a tab.

## Three display modes (chosen before first paint, kept in sync by the controller)
| Mode | When | What you get |
| --- | --- | --- |
| `pin` | ≥ 62rem wide and ≥ 30rem tall (so ordinary laptop browser windows qualify) | everything pinned to one screen, driven by scroll |
| `flow` | smaller screens | the avatar intro, then ordinary stacked windows |
| (none) | no JS, or `prefers-reduced-motion` | a plain, fully readable stacked page |

## Where things live
```
data/            profile · about · skills · projects · experience · navigation · scenes (the timeline)
lib/scenes.ts    pure timeline maths (unit-tested): scroll position → every window's state
lib/scene-store  tiny store for mode / active section / current beat
lib/scroll-nav   scrollToScene / scrollToStep
components/os/   scene-controller (the engine), XP window chrome, icons, wallpaper, desktop icons
components/scenes/  hero · about · skills · projects · experience · contact
components/layout/  taskbar (Start menu + mobile drawer), theme toggle
components/neko/    NekoCat, guide, toggle, yarn ball
```
Edit the scroll lengths in `data/scenes.ts` (in screen heights). Colours are tokens in `app/globals.css`.

## Notes
- **Theme switch:** circular View Transition from the tray button, both directions (`lib/theme-transition.ts`;
  the matching CSS is at the bottom of `globals.css`).
- **Mobile menu:** the green button is the bottom-opening Vaul drawer (`components/ui/drawer.tsx` is unchanged).
  Its links call `scrollToScene` after a 650 ms settle, because Vaul restores scroll 500 ms after closing.
- **Icons are original drawings** in the Luna style. No Microsoft artwork is used.
- **Accessibility:** every window's content stays in the DOM in reading order; the active window is the only
  one exposed on the pinned desktop and focusing into a hidden one scrolls it into view; skip link; reduced
  motion; visible focus.
