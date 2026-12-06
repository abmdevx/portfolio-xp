import styles from "./wallpaper.module.css";

/**
 * The desktop wallpaper: sky, drifting clouds and two rolling hills. Pure SVG, coloured through
 * CSS variables, so the same artwork becomes a night scene in dark mode.
 */
export function Wallpaper() {
  return (
    <div className={styles.wall} aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={styles.svg}>
        <defs>
          <linearGradient id="wp-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className={styles.skyTop} />
            <stop offset=".55" className={styles.skyMid} />
            <stop offset="1" className={styles.skyLow} />
          </linearGradient>
          <linearGradient id="wp-hill1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className={styles.hillBack} />
            <stop offset="1" className={styles.hillShade} />
          </linearGradient>
          <linearGradient id="wp-hill2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className={styles.hillFront} />
            <stop offset="1" className={styles.hillShade} />
          </linearGradient>
          <filter id="wp-blur" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <rect width="1600" height="900" fill="url(#wp-sky)" />
        <g className={styles.stars}>
          {STARS.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} />
          ))}
        </g>
        <g className={styles.clouds} filter="url(#wp-blur)">
          <g className={styles.c1}>
            <ellipse cx="320" cy="190" rx="190" ry="42" />
            <ellipse cx="430" cy="160" rx="120" ry="38" />
            <ellipse cx="230" cy="168" rx="100" ry="30" />
          </g>
          <g className={styles.c2}>
            <ellipse cx="1040" cy="120" rx="230" ry="38" />
            <ellipse cx="1150" cy="96" rx="130" ry="34" />
          </g>
          <g className={styles.c3}>
            <ellipse cx="1380" cy="300" rx="170" ry="30" />
            <ellipse cx="760" cy="260" rx="150" ry="26" />
          </g>
        </g>
        <path d="M0 610 C 260 520 520 560 800 600 C 1080 640 1330 540 1600 590 V900 H0z" fill="url(#wp-hill1)" />
        <path d="M0 730 C 300 600 640 640 920 700 C 1200 760 1420 650 1600 690 V900 H0z" fill="url(#wp-hill2)" />
        <path d="M0 800 C 260 740 560 770 860 810 C 1160 850 1400 790 1600 820 V900 H0z" className={styles.grass} />
      </svg>
    </div>
  );
}

const STARS: readonly (readonly [number, number, number])[] = [
  [120, 80, 1.6], [260, 210, 1.2], [410, 60, 1.8], [560, 150, 1.2], [700, 90, 1.6], [860, 220, 1.2],
  [980, 70, 1.8], [1120, 180, 1.4], [1260, 60, 1.6], [1390, 140, 1.2], [1500, 230, 1.8], [90, 300, 1.2],
  [330, 340, 1.4], [640, 320, 1.2], [930, 330, 1.6], [1210, 310, 1.2], [1470, 360, 1.4],
];
