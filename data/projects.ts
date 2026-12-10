/**
 * Projects — curated from github.com/abmdevx.
 *
 * Every entry is an ORIGINAL (non-fork) public repository. The copy below was written from each
 * repo's own README, manifest and dependencies, not from memory. Live numbers (last push date,
 * stars, homepage = live demo) are overlaid at build/ISR time from GitHub's REST API by
 * `lib/github.ts`; the `updated` values here are the snapshot used if the API is unreachable.
 *
 * Deliberately left out: forks, and the C++ / DSA / learning-archive repos
 * (Data-Structure-Algorithms, bank-cli, inventory-cli, cpp-archive, learn-nodejs).
 */
export type Project = {
  /** GitHub repository name (the REST API's `name`). */
  repo: string;
  /** Display name. */
  name: string;
  /** What kind of thing it is: shown on the poster. */
  kind: string;
  summary: string;
  highlights: string[];
  tech: string[];
  /** Primary language as reported by GitHub. */
  language: string;
  github: string;
  /** Live demo, only when GitHub's `homepage` field is set (filled by lib/github.ts). */
  live?: string;
  /** ISO date of the latest push (snapshot). */
  updated: string;
  stars?: number;
};

const gh = (repo: string) => `https://github.com/abmdevx/${repo}`;

export const projects: Project[] = [
  {
    repo: "packet-picnic",
    name: "Packet Picnic",
    kind: "Full-stack · file sharing",
    summary:
      "A full-stack file-sharing platform: upload files straight to Cloudinary, get a unique shareable link for each one, and manage everything from a searchable dashboard with trash and restore.",
    highlights: [
      "Google sign-in with protected, user-specific files",
      "Cloudinary uploads are signed on the server, so secrets never reach the client",
      "Dashboard to search, sort, trash, restore and permanently delete files",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Express", "MongoDB", "Cloudinary", "JWT", "Zod"],
    language: "TypeScript",
    github: gh("packet-picnic"),
    updated: "2026-11-09",
  },
  {
    repo: "docraft",
    name: "Docraft",
    kind: "Chrome extension",
    summary:
      "A local-first Chrome extension (Manifest V3) that turns pasted AI responses into editable Word (.docx), styled PDF or standalone HTML files, with a live-preview workspace for fonts, page layout and themes.",
    highlights: [
      "Markdown-aware parsing: headings, lists, tables, code blocks, quotes and links",
      "KaTeX renders LaTeX formulas as crisp images in PDF exports",
      "Add several pastes and download the whole batch as one ZIP",
    ],
    tech: ["React", "TypeScript", "Chrome Extensions API", "Manifest V3", "docx", "pdfmake", "KaTeX", "markdown-it", "JSZip"],
    language: "TypeScript",
    github: gh("docraft"),
    updated: "2026-11-06",
  },
  {
    repo: "learn-mate",
    name: "LearnMate",
    kind: "Full-stack · social learning",
    summary:
      "A collaborative learning platform that matches students with compatible study partners by interests, goals, skill level, availability and timezone. Mutual likes create matches that unlock private, real-time messaging.",
    highlights: [
      "Guided multi-step onboarding and personalised learning profiles",
      "Compatibility-based discovery with a mutual-like matching system",
      "Real-time private messaging with live notifications",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Appwrite", "Redux Toolkit", "React Router"],
    language: "TypeScript",
    github: gh("learn-mate"),
    updated: "2026-11-05",
  },
  {
    repo: "linkra",
    name: "Linkra",
    kind: "Full-stack · URL shortener",
    summary:
      "A full-stack URL shortener with a React dashboard, JWT authentication and MongoDB-backed link history. Shorten links anonymously or while signed in.",
    highlights: [
      "Create short links with or without an account",
      "View and copy your previously shortened links",
      "JWT-protected dashboard APIs",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
    language: "JavaScript",
    github: gh("linkra"),
    updated: "2026-11-03",
  },
  {
    repo: "restora",
    name: "Restora",
    kind: "Full-stack · restaurant ops",
    summary:
      "A restaurant management platform with a React frontend and an Express/MongoDB API: menu and availability, tables and reservations, orders and payments, inventory and operational reports.",
    highlights: [
      "Cookie-based JWT authentication with a protected dashboard",
      "Menu, tables, reservations, orders and inventory in one place",
      "Request validation with Zod and a versioned REST API",
    ],
    tech: ["React 19", "Vite", "React Router", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Zod"],
    language: "JavaScript",
    github: gh("restora"),
    updated: "2026-11-03",
  },
  {
    repo: "eventra",
    name: "Eventra",
    kind: "Full-stack · MERN",
    summary:
      "A full-stack event registration system. Users discover and register for events; admins manage them with owner-assigned permissions; the owner gets a dedicated administration and audit dashboard.",
    highlights: [
      "JWT access and refresh tokens with user, admin and owner roles",
      "Registration with capacity and duplicate checks, history and cancellation",
      "AI-generated event descriptions via Google Gemini, plus interactive OpenAPI docs",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT", "Zod", "Google Gemini", "Swagger"],
    language: "JavaScript",
    github: gh("eventra"),
    updated: "2026-11-01",
  },
  {
    repo: "pixelfolio",
    name: "Pixelfolio",
    kind: "Game · explorable portfolio",
    summary:
      "An explorable pixel-art developer portfolio: walk a Tiny Dungeon world, find five shrines and discover each section in context. React renders the panels while Phaser 3 powers movement, collisions, camera and scenes.",
    highlights: [
      "Playable hub with About, Skills, Projects, Experience and Contact shrines",
      "Keyboard controls on desktop, an on-screen D-pad on touch devices",
      "Treasure Vault where every chest opens a project",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Phaser 3"],
    language: "TypeScript",
    github: gh("pixelfolio"),
    updated: "2026-10-25",
  },
  {
    repo: "collabboard",
    name: "CollabBoard",
    kind: "Real-time · whiteboard",
    summary:
      "A real-time collaborative whiteboard for sketching, planning and sharing ideas in room-based workspaces, with live cursors, synchronised undo/redo and room chat.",
    highlights: [
      "Pencil, lines, shapes, arrows and text on a Canvas drawing surface",
      "Live collaborator cursors, synchronised undo/redo, save and load",
      "Room chat with an optional voice chat; MongoDB persistence with an in-memory fallback",
    ],
    tech: ["React", "Vite", "Zustand", "Tailwind CSS", "Canvas API", "Socket.IO", "Express", "MongoDB"],
    language: "JavaScript",
    github: gh("collabboard"),
    updated: "2026-10-23",
  },
  {
    repo: "1tapdial",
    name: "1TapDial",
    kind: "Chrome extension",
    summary:
      "An open-source Chrome extension that detects phone numbers in Google Sheets, sends them to an open Google Voice tab and starts the call automatically. Vanilla JavaScript on Manifest V3, with no backend or runtime dependencies.",
    highlights: [
      "Detects and normalises numbers of 10 to 15 digits, including formatted ones",
      "Hands the number to the Google Voice dialer and clicks Call",
      "Reconnects its content scripts from the popup and retries while the UI renders",
    ],
    tech: ["JavaScript", "Chrome Extensions API", "Manifest V3", "Google Voice", "Google Sheets"],
    language: "JavaScript",
    github: gh("1tapdial"),
    updated: "2026-10-22",
  },
  {
    repo: "bitetrack",
    name: "BiteTrack",
    kind: "Mobile · React Native",
    summary:
      "A calm, polished meal diary for your phone. Log breakfast, lunch, dinner and snacks with photos and notes, see your day at a glance on a dashboard, and keep a tracking streak going.",
    highlights: [
      "Home dashboard, searchable day-grouped diary and profile stats, with Expo Router tabs and dynamic routes",
      "Add and edit meals with camera or library photos, date and time pickers, and notes",
      "Custom cream and sage design system with loading skeletons, empty states, toasts and confirmation dialogs",
    ],
    tech: ["React Native", "Expo", "Expo Router", "TypeScript", "React Context", "Supabase"],
    language: "TypeScript",
    github: gh("bitetrack"),
    updated: "2026-09-05",
  },
  {
    repo: "streamline",
    name: "Streamline",
    kind: "Full-stack · video platform",
    summary:
      "A YouTube-and-Twitter-inspired video and community platform built end to end in strict TypeScript: uploads, channels, playlists, subscriptions, community posts and a creator-studio dashboard, powered by MongoDB aggregation pipelines.",
    highlights: [
      "JWT access and refresh token rotation with reuse detection, delivered in httpOnly cookies",
      "Video and image pipeline through Multer and Cloudinary, with upload progress in a creator Studio",
      "Hardened Express 5 API with Zod validation, rate limiting and $lookup / $group analytics, documented with Swagger",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Node.js", "Express", "MongoDB", "Zod", "Cloudinary", "JWT", "Swagger"],
    language: "TypeScript",
    github: gh("streamline"),
    updated: "2026-11-22",
  },
  {
    repo: "notefall",
    name: "Notefall",
    kind: "Desktop · automation",
    summary:
      "A desktop automation tool that logs into the university LMS, finds lectures by section and week and downloads them automatically, with duplicate-safe state tracking. Playwright drives Chromium inside an Electron shell.",
    highlights: [
      "Re-runs only fetch new lectures and never re-download old ones",
      "Skips lectures scheduled for a future date",
      "Semester scan mode reports missing and up-to-date counts without downloading",
    ],
    tech: ["Node.js", "Playwright", "Electron"],
    language: "JavaScript",
    github: gh("notefall"),
    updated: "2026-08-04",
  },
  {
    repo: "draftnest",
    name: "Draftnest",
    kind: "Editor · offline-first",
    summary:
      "A rich-text editor playground built from scratch to learn editor architecture: custom toolbars and extensions, a JSON document model, manual saves and offline drafts that sync back to Supabase.",
    highlights: [
      "Offline drafts in Local Storage with automatic sync when the connection returns",
      "Multiple documents with relative last-saved timestamps",
      "Headings, lists, blockquotes, code blocks, alignment and highlighting",
    ],
    tech: ["React", "TypeScript", "Tiptap", "Supabase", "Tailwind CSS"],
    language: "TypeScript",
    github: gh("draftnest"),
    updated: "2026-08-04",
  },
];
