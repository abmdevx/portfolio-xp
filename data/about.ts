export const aboutFacts = [
  { label: "Studying", value: "Final-year Software Engineering" },
  { label: "Now", value: "React Native Developer intern at WriteO AI" },
  {
    label: "Working on",
    value: "Offline-first architecture, real-time collaborative editors, and mobile search performance",
  },
] as const;

export const aboutStack = {
  main: ["React", "Node.js", "Express", "MongoDB"],
  alsoUses: ["TypeScript", "Supabase", "Tiptap", "WatermelonDB", "Yjs"],
} as const;

/** Phrases of the bio that get a highlighter stroke. Each must appear verbatim in `profile.bio`. */
export const bioHighlights = [
  "offline-first architecture",
  "real-time collaborative editors",
  "mobile search performance",
  "MERN",
] as const;

export type LearningTrack = {
  slug: string;
  label: string;
  verb: string;
  topics: string[];
};

export const learningTracks: LearningTrack[] = [
  {
    slug: "ai-llms",
    label: "AI & LLMs",
    verb: "exploring",
    topics: ["LLMs", "Prompt engineering", "Groq", "Ollama", "Local models", "AI agents", "AI-powered applications"],
  },
  {
    slug: "computer-vision",
    label: "Computer Vision",
    verb: "learning",
    topics: ["Python", "Flask", "OpenCV", "DeepFace", "Face embeddings", "Image similarity matching"],
  },
  {
    slug: "devtools-software-engineering",
    label: "DevTools",
    verb: "exploring",
    topics: [
      "npm dependency management",
      "Security vulnerabilities",
      "Git/GitHub workflows",
      "Browser extensions",
      "Electron",
      "Open-source licensing",
    ],
  },
];
