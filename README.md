# Abdullah Bin Mughira — Portfolio XP

A portfolio that is a Windows XP-style computer. Next.js 16 · React 19 · Tailwind v4 · shadcn/ui · Vaul · next-themes.
No web font is downloaded (Tahoma / Segoe UI system stack).

## The experience
1. **Boot** — a black start-up splash with a progress bar (click or press a key to skip).
2. **Welcome** — your account on the right, *Turn off computer* bottom-left. Click the account: a circle opens
   from the avatar and widens into the desktop.
3. **Desktop** — icons (double-click, or Enter, or a tap on touch), a taskbar, a Start menu with All Programs
   (every project), and real windows: drag by the title bar, resize from any edge or corner, **Minimize**
   (shrinks to its taskbar button), **Maximize / Restore** (or double-click the title bar), **Close**.
   Every project folder opens in its own code window.
4. **Log Off** returns to the welcome screen. **Turn Off Computer** shuts down to a black screen with a
   power button; pressing it boots again.

On phones every window opens full-screen with just a ✕, and the green hamburger opens a bottom drawer.

## Run it
```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm start
npm run typecheck && npm run lint
```
Optional `.env.local`: `GITHUB_TOKEN=…` (see `.env.example`) raises GitHub's anonymous rate limit for the
project metadata merge in `lib/github.ts` (hourly ISR). A fine-grained token with *public repos, read-only,
no permissions* is enough.

## Architecture
```
lib/os-core.ts       pure state machine: power states + windows (open/close/focus/min/max/move/resize)
lib/os-geometry.ts   pure maths: where windows open, drag clamping, resize rules
lib/os-store.ts      tiny external store + hooks around os-core
lib/os-dom.ts        minimise-to-taskbar animation aim, taskbar click behaviour
components/os/       boot / login / progress / off screens, desktop, window, icons, apps registry
components/layout/   taskbar, Start menu, theme toggle
components/apps/     the contents of each window (About, Skills, Projects, Editor, Experience, Contact, Activity)
components/neko/     NekoCat, guide, toggle, yarn ball (the cat only roams while the desktop is up)
data/                profile · about · skills · projects · experience · navigation
```
The window manager's logic is pure and unit-tested; the components only render it and forward events.

## Notes
- **Theme switch:** circular View Transition from the tray button, both directions (`lib/theme-transition.ts`
  and the rules at the bottom of `globals.css`).
- **Mobile drawer:** `components/ui/drawer.tsx` is unchanged shadcn; its links wait 650 ms (Vaul restores
  scroll 500 ms after closing) before opening the app.
- **Branding:** the boot/login logo, wordmark and all icons are original drawings. The layouts follow the
  classic XP boot and welcome flow, but no Microsoft logo, wordmark, icon or sound is used.
- **No page scroll:** the page is a fixed screen. Without JavaScript a plain-HTML version of the content is shown.
