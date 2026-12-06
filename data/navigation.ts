/** The six sections, in running order. `icon` picks the desktop / taskbar icon. */
export const navItems = [
  { id: "home", label: "Home", icon: "home", index: "01" },
  { id: "about", label: "About", icon: "user", index: "02" },
  { id: "skills", label: "Skills", icon: "computer", index: "03" },
  { id: "projects", label: "Projects", icon: "folder", index: "04" },
  { id: "experience", label: "Experience", icon: "doc", index: "05" },
  { id: "contact", label: "Contact", icon: "messenger", index: "06" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];
export type IconKey = (typeof navItems)[number]["icon"];

/** Module-level so its identity is stable. */
export const sectionIds: readonly SectionId[] = navItems.map((item) => item.id);
