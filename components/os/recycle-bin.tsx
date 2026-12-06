"use client";

import { toast } from "sonner";

import { IconRecycle } from "./xp-icons";

/** A decorative desktop icon with a tiny easter egg. */
export function RecycleBin({ className }: { className?: string }) {
  return (
    <button
      type="button"
      tabIndex={-1}
      className={className}
      onClick={() => toast("Recycle Bin", { description: "Empty. The cat already took care of it." })}
    >
      <IconRecycle />
      <span>Recycle Bin</span>
    </button>
  );
}
