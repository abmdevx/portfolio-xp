"use client";

import { useState } from "react";
import { toast } from "sonner";

import { os } from "@/lib/os-store";
import type { AppId } from "@/lib/os-core";
import { cn } from "@/lib/utils";

import styles from "./desktop-icons.module.css";
import { IconActivity, IconComputer, IconDoc, IconFolder, IconMessenger, IconRecycle, IconUser } from "./xp-icons";

const ICONS: { key: string; app?: AppId; label: string; icon: React.ReactNode }[] = [
  { key: "about", app: "about", label: "About Me", icon: <IconUser /> },
  { key: "skills", app: "skills", label: "My Computer", icon: <IconComputer /> },
  { key: "projects", app: "projects", label: "My Projects", icon: <IconFolder /> },
  { key: "experience", app: "experience", label: "Experience", icon: <IconDoc /> },
  { key: "contact", app: "contact", label: "Messenger", icon: <IconMessenger /> },
  { key: "activity", app: "activity", label: "Task Manager", icon: <IconActivity /> },
  { key: "recycle", label: "Recycle Bin", icon: <IconRecycle /> },
];

/** Desktop shortcuts. Click selects, double-click opens. Enter and a tap on a touch screen open straight away. */
export function DesktopIcons() {
  const [picked, setPicked] = useState<string | null>(null);

  const open = (i: (typeof ICONS)[number]) => {
    if (i.app) os.open(i.app);
    else toast("Recycle Bin", { description: "Empty. The cat already took care of it." });
  };

  return (
    <div className={styles.icons} role="group" aria-label="Desktop">
      {ICONS.map((i) => (
        <button
          key={i.key}
          type="button"
          className={cn(styles.icon, picked === i.key && styles.on)}
          onClick={(e) => {
            setPicked(i.key);
            const touch = (e.nativeEvent as PointerEvent).pointerType === "touch";
            if (e.detail === 0 || touch) open(i);
          }}
          onDoubleClick={() => open(i)}
          onBlur={() => setPicked((p) => (p === i.key ? null : p))}
        >
          {i.icon}
          <span>{i.label}</span>
        </button>
      ))}
    </div>
  );
}
