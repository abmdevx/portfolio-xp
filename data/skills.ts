/** The file-icon colour of a skill group. */
export type Tone = "blue" | "orange" | "green" | "purple";

export type Skill = {
  name: string;
  /** Two-letter "element symbol" shown on the table tile. */
  symbol: string;
  /** What the technology is, in one plain sentence. */
  note: string;
};

export type SkillGroup = {
  id: string;
  label: string;
  caption: string;
  /** Colour of this group's file icons. */
  tone: Tone;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    caption: "interfaces & interaction",
    tone: "blue",
    skills: [
      { name: "React", symbol: "Re", note: "Component model for building interfaces." },
      { name: "Next.js", symbol: "Nx", note: "React framework for routing, rendering, and deploys." },
      { name: "React Native / Expo", symbol: "Rn", note: "Native iOS and Android apps written in React." },
      { name: "TypeScript", symbol: "Ts", note: "Typed JavaScript, shared across web, mobile, and server." },
      { name: "Tailwind CSS", symbol: "Tw", note: "Utility-first styling." },
      { name: "GSAP", symbol: "Gs", note: "Timeline-based animation." },
      { name: "Framer Motion", symbol: "Fm", note: "Declarative animation for React." },
    ],
  },
  {
    id: "mobile-offline",
    label: "Mobile & Offline",
    caption: "offline-first & sync",
    tone: "orange",
    skills: [
      { name: "Tiptap", symbol: "Tp", note: "Headless rich-text editor framework." },
      { name: "Yjs (CRDT)", symbol: "Yj", note: "Merges concurrent edits without conflicts." },
      { name: "WatermelonDB", symbol: "Wm", note: "Reactive local database for React Native, built to sync." },
      { name: "SQLite FTS5", symbol: "Fs", note: "Full-text search inside SQLite." },
      { name: "RxDB", symbol: "Rx", note: "Offline-first reactive database with replication." },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    caption: "services & data",
    tone: "green",
    skills: [
      { name: "Node.js", symbol: "Nd", note: "JavaScript runtime for servers and tooling." },
      { name: "Socket.IO", symbol: "Io", note: "Real-time, bidirectional events." },
      { name: "Express", symbol: "Ex", note: "Minimal web framework for Node APIs." },
      { name: "REST APIs", symbol: "Rs", note: "HTTP resources between clients and services." },
      { name: "Supabase", symbol: "Sb", note: "Postgres, auth, and realtime as a service." },
      { name: "MongoDB", symbol: "Mg", note: "Document database." },
      { name: "Appwrite", symbol: "Aw", note: "Open-source backend: auth, database, and storage." },
    ],
  },
  {
    id: "tooling",
    label: "Tooling",
    caption: "workflow & delivery",
    tone: "purple",
    skills: [
      { name: "Git", symbol: "Gi", note: "Version control." },
      { name: "GitHub Actions", symbol: "Ga", note: "CI/CD workflows on GitHub." },
      { name: "Docker", symbol: "Dk", note: "Containers for repeatable environments." },
      { name: "Jest", symbol: "Je", note: "Unit testing for JavaScript." },
      { name: "Playwright", symbol: "Pw", note: "End-to-end browser testing." },
    ],
  },
];
