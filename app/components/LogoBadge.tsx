/**
 * Transparent copy of public/images/logo/masyudhadev.jfif in its original
 * colours (black "PORTFOLIO"), made to sit on the white plate below.
 */
export const BADGE_LOGO_SRC = '/images/logo/masyudhadev-badge.png';

// Flat, wide hexagon with rounded corners, sized for the wide logo (2.82:1).
const HEX_PATH =
  'M49.4 20 Q56 10 68 10 L172 10 Q184 10 190.6 20 L227.4 76 Q234 86 227.4 96 ' +
  'L190.6 152 Q184 162 172 162 L68 162 Q56 162 49.4 152 L12.6 96 Q6 86 12.6 76 Z';

const scaleAroundCenter = (s: number) =>
  `translate(120 86) scale(${s}) translate(-120 -86)`;

/** WE10-style emblem: white hexagon plate with the Masyudha.DEV logo. */
export default function LogoBadge() {
  return (
    <svg className="pes-badge-svg" viewBox="0 0 240 172" aria-hidden="true">
      <defs>
        <linearGradient id="pes-badge-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#eef0f4" />
          <stop offset="1" stopColor="#d5d9e2" />
        </linearGradient>
        <linearGradient id="pes-badge-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Plate, inner bevel line, top sheen */}
      <path d={HEX_PATH} fill="url(#pes-badge-plate)" />
      <path
        d={HEX_PATH}
        fill="none"
        stroke="#b9bfcb"
        strokeWidth="1.2"
        transform={scaleAroundCenter(0.93)}
      />
      <path
        d={HEX_PATH}
        fill="url(#pes-badge-sheen)"
        opacity="0.5"
        transform={scaleAroundCenter(0.97)}
      />

      {/* Logo is 800×284; placed so its corners stay inside the slanted sides */}
      <image
        href={BADGE_LOGO_SRC}
        x="28"
        y="53.4"
        width="184"
        height="65.3"
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
}
