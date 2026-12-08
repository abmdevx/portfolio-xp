# Design notes

**Idea.** The portfolio is a computer you switch on. Power states (off → boot → welcome → desktop → log off /
shut down) are a small state machine; the desktop is a real window manager.

**Look.** Windows XP "Luna": blue title bars, beige window faces, a green Start button, Bliss-style wallpaper
(SVG, a starry night in dark mode). Dark mode is the same OS after dark.

**Type.** One Segoe-style stack. Window chrome in Trebuchet MS bold, as XP did.

**Interaction principles.** Every button does what its icon says. Minimise animates to its taskbar button.
A covered window is reachable from the taskbar. Keyboard: Enter on an icon or folder opens it; the account
tile and the power button take focus automatically; new windows take focus.

**Responsive.** Phones: windows are always full-screen and the only control is ✕; icons form a grid; the
hamburger opens the bottom drawer. Short laptop screens: windows scale down and scroll inside themselves.
