export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string[];
  tech: string[];
  current?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    id: "writeo-ai",
    company: "WriteO AI",
    role: "React Native Developer Intern",
    duration: "Jul 2026 — Sep 2026",
    description: [
      "Built offline-first mobile features on a WatermelonDB + Yjs + Supabase outbox architecture.",
      "Researched mobile search SQLite FTS5, FlexSearch, MiniSearch and editor tooling.",
      "Optimized performance for a real-time, offline-capable collaborative editor.",
      "Collaborated with the engineering team to ship features across React Native and web.",
    ],
    tech: ["React Native", "Expo", "WatermelonDB", "Yjs", "Supabase", "Tiptap"],
  },
  {
    id: "swift-trucx",
    company: "Swift Trucx",
    role: "Sales Agent",
    duration: "Feb 2026 — Aug 2026",
    description: [
      "Managed outbound sales and driver outreach across logistics accounts.",
      "Identified new sales opportunities and connected with potential clients.",
      "Built and maintained client relationships through regular communication.",
      "Handled high-volume outbound calls and coordinated loads with dispatch.",
    ],
    tech: ["Cold Calling", "Client Relations", "Logistics", "Sales"],
  },
];
