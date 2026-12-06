# Design notes

**Concept.** You are logging on to Abdullah's computer. The welcome screen is the first thing you see; the
avatar is a porthole that opens as you scroll, then widens into the desktop. Everything after that is windows.

**Look.** Windows XP "Luna": blue title bars, beige window faces, a green Start button, a Bliss-style
wallpaper (SVG, so it becomes a starry night in dark mode). Dark mode is the same OS after dark.

**Type.** One clean Segoe-style stack (Tahoma, Segoe UI, Noto Sans). Hierarchy from size, weight and
tracking. Window chrome uses Trebuchet MS bold, as XP did.

**Motion.** Everything is scroll-driven through CSS custom properties written once per frame by one
controller; React state only changes on discrete beats (a tab, a folder). No per-frame renders.

**Dropped on purpose:** the handwriting font and the print-shop look of the previous version.
