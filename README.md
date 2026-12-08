# Abdullah's Portfolio XP

A personal portfolio inspired by the classic Windows XP desktop experience. Explore my background, skills, projects, and experience through an interactive desktop environment.

<p align="center">
  <img src="./public/screenshots/01-cover.png" alt="Windows XP Portfolio Cover" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/abmdevx">GitHub</a> ·
  <a href="https://www.linkedin.com/in/abdullah-bin-mughira">LinkedIn</a> ·
  <a href="mailto:abdullahbuttdevx@gmail.com">Email</a>
</p>

---

## Overview

This project transforms a personal portfolio into a Windows XP-inspired desktop simulation. Visitors can boot the system, log in, explore desktop icons, open applications, and navigate portfolio content through familiar operating-system interactions.

It combines nostalgic desktop aesthetics with modern web technologies, responsive layouts, and accessibility-focused features.

## Features

- **Windows XP-inspired Desktop** — Classic wallpaper, desktop icons, taskbar, and interface styling.
- **Boot & Login Experience** — Animated startup screen, user login, and desktop reveal transition.
- **Interactive Desktop Navigation** — Access portfolio sections through desktop icons and the Start Menu.
- **Window Management** — Open, close, minimize, restore, maximize, and switch between application windows.
- **About & Skills** — Explore personal information and technical skills.
- **Projects Explorer** — Browse project folders and open individual project details and code views.
- **GitHub Integration** — Retrieve live project metadata, including last push dates, stars, and demo links, with a static-data fallback.
- **GitHub Activity** — View a contribution calendar inside the Task Manager window.
- **Experience & Contact** — Explore professional experience and contact information.
- **Neko Companion** — Optional interactive pixel cat that can be toggled from the taskbar.
- **Theme Switching** — Light and dark themes with system preference support.
- **Live Clock** — Displays the current time using the configured local time zone.
- **Mobile Navigation** — Responsive navigation drawer and mobile-friendly application layouts.
- **Accessibility** — Keyboard interactions, visible focus states, reduced-motion support, and a no-JavaScript fallback.

## Screenshots

<table>
  <tr>
    <td colspan="2" align="center">
      <img src="./public/screenshots/02-desktop.png" alt="Windows XP Portfolio Desktop" width="100%" />
      <br />
      <sub><b>Desktop Experience</b></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./public/screenshots/03-about.png" alt="About Window" width="100%" />
      <br />
      <sub><b>About Window</b></sub>
    </td>
    <td width="50%" align="center">
      <img src="./public/screenshots/04-projects.png" alt="Projects Explorer" width="100%" />
      <br />
      <sub><b>Projects Explorer</b></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./public/screenshots/05-task-manager.png" alt="GitHub Activity Window" width="100%" />
      <br />
      <sub><b>GitHub Activity</b></sub>
    </td>
    <td width="50%" align="center">
      <img src="./public/screenshots/06-dark-mode.png" alt="Dark Mode" width="100%" />
      <br />
      <sub><b>Dark Mode</b></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./public/screenshots/07-mobile-desktop.png" alt="Mobile Desktop Experience" width="100%" />
      <br />
      <sub><b>Mobile Desktop</b></sub>
    </td>
    <td width="50%" align="center">
      <img src="./public/screenshots/08-mobile-projects.png" alt="Mobile Projects Experience" width="100%" />
      <br />
      <sub><b>Mobile Projects</b></sub>
    </td>
  </tr>
</table>

## Technology Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 16 |
| UI Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, CSS Modules |
| UI Components | Radix UI, Vaul |
| Icons | Lucide React, Custom Windows XP Icons |
| Theme Management | next-themes |
| GitHub Integration | GitHub REST API |
| GitHub Activity | react-github-calendar |
| Notifications | Sonner |
| Analytics | Vercel Analytics, Speed Insights |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/abmdevx/portfolio-xp.git
```

Navigate to the project directory:

```bash
cd portfolio-xp
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Code Quality

Run TypeScript checks:

```bash
npm run typecheck
```

Run ESLint:

```bash
npm run lint
```

## Environment Variables

GitHub integration works without authentication. However, GitHub applies lower rate limits to unauthenticated API requests.

To increase the available API rate limit, create a `.env.local` file in the project root:

```env
GITHUB_TOKEN=your_github_token
```

The token is optional. See `.env.example` for the configuration reference.

## GitHub Project Synchronization

The project includes a script to compare public GitHub repositories against the curated project list in `data/projects.ts`.

Run:

```bash
npm run sync:github
```

The script lists public repositories, their latest push dates, primary languages, descriptions, topics, and demo URLs. It also identifies repositories that are not yet included in the curated project list.

An optional `GITHUB_TOKEN` can be used to increase the GitHub API rate limit.

## Project Structure

```text
├── app/                  # Next.js routes, layout and global styles
├── components/
│   ├── apps/             # About, skills, projects, experience and contact windows
│   ├── layout/           # Taskbar, Start Menu and theme controls
│   ├── neko/             # Interactive Neko companion
│   ├── os/               # Desktop, boot, login and window system
│   └── ui/               # Reusable UI components
├── data/                 # Profile, projects, skills, experience and navigation data
├── hooks/                # Custom React hooks
├── lib/                  # GitHub API, desktop state, utilities and animations
├── public/               # Static assets, Neko files and screenshots
├── scripts/              # GitHub synchronization script
├── .env.example          # Environment variable reference
├── LICENSE               # MIT License
└── package.json          # Dependencies and project scripts
```

## Portfolio Sections

| Section | Description |
|---|---|
| Home | Desktop environment and welcome experience |
| About | Personal background and introduction |
| Skills | Technical skills and technologies |
| Projects | Selected development projects |
| Experience | Professional experience |
| Contact | Contact information and social links |
| GitHub Activity | GitHub contribution history |

## Version History

| Version | Description |
|---|---|
| [v1.0.0](https://github.com/abmdevx/portfolio-xp/releases/tag/v1.0.0) | Initial Windows XP portfolio concept |
| [v2.0.0](https://github.com/abmdevx/portfolio-xp/releases/tag/v2.0.0) | Expanded desktop experience and major improvements |

See [all releases](https://github.com/abmdevx/portfolio-xp/releases) for the portfolio's evolution.

## License

This project is licensed under the [MIT License](LICENSE).