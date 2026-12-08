import type { IconKey } from "@/data/navigation";
import type { Tone } from "@/data/skills";

/**
 * Original, hand-drawn icons in the glossy Luna style. None of this is Microsoft artwork.
 * All are 32×32 and decorative (aria-hidden); the label next to them carries the meaning.
 */
type P = React.SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 32 32", "aria-hidden": true, focusable: false } as const;

export function IconComputer(p: P) {
  return (
    <svg {...base} {...p}>
      <defs>
        <linearGradient id="ic-scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5fb0ff" /><stop offset="1" stopColor="#1a56d6" /></linearGradient>
        <linearGradient id="ic-case" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f1e4" /><stop offset="1" stopColor="#b9b49c" /></linearGradient>
      </defs>
      <rect x="3" y="3" width="26" height="19" rx="2.5" fill="url(#ic-case)" stroke="#7d7966" />
      <rect x="5.5" y="5.5" width="21" height="14" rx="1" fill="url(#ic-scr)" stroke="#0b3a99" />
      <path d="M6 16c5-5 9-1 14-5l6 1v6H6z" fill="#3fa23a" opacity=".85" />
      <rect x="11" y="22" width="10" height="3" fill="#cfcab4" stroke="#7d7966" />
      <rect x="7" y="25" width="18" height="3.5" rx="1" fill="url(#ic-case)" stroke="#7d7966" />
    </svg>
  );
}

export function IconFolder({ open, code, ...p }: P & { open?: boolean; code?: boolean }) {
  return (
    <svg {...base} {...p}>
      <defs>
        <linearGradient id="ic-fold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a0" /><stop offset="1" stopColor="#f0b72f" /></linearGradient>
        <linearGradient id="ic-fold2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset="1" stopColor="#f6c850" /></linearGradient>
      </defs>
      <path d="M2 8a2 2 0 0 1 2-2h8l3 3h13a1.5 1.5 0 0 1 1.5 1.5V25a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="url(#ic-fold)" stroke="#b58a1a" />
      {open ? (
        <path d="M2 26 6 13h25l-4 13z" fill="url(#ic-fold2)" stroke="#b58a1a" strokeLinejoin="round" />
      ) : (
        <path d="M2 12h28v13a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="url(#ic-fold2)" stroke="#b58a1a" />
      )}
      {code ? (
        <g>
          <rect x="17" y="15" width="13" height="11" rx="2" fill="#1f6fe0" stroke="#0b3a99" />
          <path d="m21 18-2.5 2.5L21 23M26 18l2.5 2.5L26 23" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}
    </svg>
  );
}

export function IconUser(p: P) {
  return (
    <svg {...base} {...p}>
      <defs>
        <linearGradient id="ic-usr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9a0" /><stop offset="1" stopColor="#f0a24a" /></linearGradient>
        <linearGradient id="ic-usr2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4d94ff" /><stop offset="1" stopColor="#1648c4" /></linearGradient>
      </defs>
      <circle cx="16" cy="11" r="6" fill="url(#ic-usr)" stroke="#a8641a" />
      <path d="M4 28c0-7 5-11 12-11s12 4 12 11z" fill="url(#ic-usr2)" stroke="#0b3a99" />
    </svg>
  );
}

export function IconDoc(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M7 3h14l6 6v20H7z" fill="#fff" stroke="#7d8aa6" />
      <path d="M21 3v6h6" fill="#dfe6f5" stroke="#7d8aa6" />
      <rect x="7" y="3" width="14" height="4" fill="#2f6fe0" />
      <path d="M10 13h14M10 17h14M10 21h14M10 25h9" stroke="#8a97b3" strokeWidth="1.5" />
    </svg>
  );
}

export function IconMessenger(p: P) {
  return (
    <svg {...base} {...p}>
      <defs>
        <linearGradient id="ic-m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8be08b" /><stop offset="1" stopColor="#2f9e44" /></linearGradient>
        <linearGradient id="ic-m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7db4ff" /><stop offset="1" stopColor="#1f5fd6" /></linearGradient>
      </defs>
      <circle cx="21" cy="9" r="4.5" fill="url(#ic-m2)" stroke="#0b3a99" />
      <path d="M13 22c0-5 3-8 8-8s8 3 8 8z" fill="url(#ic-m2)" stroke="#0b3a99" />
      <circle cx="11" cy="12" r="5" fill="url(#ic-m1)" stroke="#1d5a1d" />
      <path d="M2 27c0-6 3.500-9 9-9s9 3 9 9z" fill="url(#ic-m1)" stroke="#1d5a1d" />
    </svg>
  );
}

export function IconRecycle(p: P) {
  return (
    <svg {...base} {...p}>
      <defs>
        <linearGradient id="ic-bin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e4ecf7" /><stop offset=".5" stopColor="#fff" /><stop offset="1" stopColor="#aebbd0" /></linearGradient>
      </defs>
      <path d="M7 9h18l-1.800 18a2 2 0 0 1-2 1.800H10.800a2 2 0 0 1-2-1.800z" fill="url(#ic-bin)" stroke="#6b7a94" />
      <rect x="5" y="6" width="22" height="3.500" rx="1" fill="#d4dcea" stroke="#6b7a94" />
      <path d="m16 13 3 5h-2v4h-2v-4h-2z" fill="#2f9e44" />
    </svg>
  );
}

export function IconHome(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M3 16 16 4l13 12h-3v11H6V16z" fill="#f6e3b0" stroke="#a8791c" strokeLinejoin="round" />
      <path d="M2 16 16 3l14 13" fill="none" stroke="#c4411b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="13" y="18" width="6" height="9" fill="#3e7bd8" stroke="#1648c4" />
    </svg>
  );
}

const ICONS = { home: IconHome, user: IconUser, computer: IconComputer, folder: IconFolder, doc: IconDoc, messenger: IconMessenger } as const;
export function NavIcon({ name, ...p }: P & { name: IconKey }) {
  const Cmp = ICONS[name];
  return <Cmp {...p} />;
}

/** A file in the Skills explorer: a page with a coloured banner carrying the 2-letter symbol. */
export function FileIcon({ symbol, tone, ...p }: P & { symbol: string; tone: Tone }) {
  return (
    <svg {...base} {...p}>
      <path d="M6 2h14l7 7v21H6z" fill="#fff" stroke="#6f7b94" />
      <path d="M20 2v7h7" fill="#dfe6f5" stroke="#6f7b94" />
      <rect x="3" y="14" width="22" height="11" rx="2" fill={`var(--tone-${tone})`} stroke="rgb(0 0 0 / .35)" />
      <text x="14" y="22.500" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff" fontFamily="Tahoma, Segoe UI, sans-serif">
        {symbol}
      </text>
    </svg>
  );
}

/** The green Start orb: an original monogram, not a flag. */
export function IconStart(p: P) {
  return (
    <svg {...base} {...p}>
      <defs>
        <radialGradient id="ic-orb" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#bdf5bd" /><stop offset=".5" stopColor="#3fae3f" /><stop offset="1" stopColor="#1b6b1b" /></radialGradient>
      </defs>
      <circle cx="16" cy="16" r="14" fill="url(#ic-orb)" stroke="#fff" strokeWidth="2" />
      <text x="16" y="21.500" textAnchor="middle" fontSize="14" fontWeight="800" fontStyle="italic" fill="#fff" fontFamily="Trebuchet MS, Segoe UI, sans-serif">
        ab
      </text>
    </svg>
  );
}

export function IconCode(p: P) {
  return (
    <svg {...base} {...p}>
      <rect x="3" y="3" width="26" height="26" rx="5" fill="#1f6fe0" stroke="#0b3a99" />
      <path d="m12 11-5 5 5 5M20 11l5 5-5 5" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconActivity(p: P) {
  return (
    <svg {...base} {...p}>
      <rect x="3" y="4" width="26" height="22" rx="2" fill="#0b1b3a" stroke="#6f7b94" />
      <path d="M5 20l5-6 4 3 5-8 4 5 4-3" fill="none" stroke="#4cf06a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="9" y="27" width="14" height="2.500" fill="#b9b49c" />
    </svg>
  );
}

/** Log Off key (Start menu / login). */
export function IconKey(p: P) {
  return (
    <svg {...base} {...p}>
      <defs><linearGradient id="ic-key" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a0" /><stop offset="1" stopColor="#f0a82f" /></linearGradient></defs>
      <rect x="2" y="2" width="28" height="28" rx="5" fill="url(#ic-key)" stroke="#fff" strokeWidth="2" />
      <circle cx="12" cy="13" r="4.5" fill="none" stroke="#fff" strokeWidth="2.4" />
      <path d="M15.500 16.500 25 26m-4-4 2.500-2.500" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" />
    </svg>
  );
}

/** The red power button used for Turn Off. */
export function IconPower(p: P) {
  return (
    <svg {...base} {...p}>
      <defs><linearGradient id="ic-pow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f58a74" /><stop offset="1" stopColor="#c8321a" /></linearGradient></defs>
      <rect x="2" y="2" width="28" height="28" rx="5" fill="url(#ic-pow)" stroke="#fff" strokeWidth="2" />
      <path d="M16 7v9M10.500 10.500a8.500 8.500 0 1 0 11 0" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" />
    </svg>
  );
}

/** A small folder-with-arrow used for "All Programs". */
export function IconPrograms(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M4 10h10l3 3h11v14H4z" fill="#e8f0ff" stroke="#6f7b94" />
      <path d="m12 17 6 4-6 4z" fill="#2f9e44" />
    </svg>
  );
}
