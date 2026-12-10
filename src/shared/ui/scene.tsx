import type { ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

/*
 * Layered illustrations from the prototype, standing in for destination
 * photos until the CMS provides images. The palettes are artwork, not UI
 * colours, so they do not use the theme tokens.
 */
const PALETTES = {
  halong: ["#F3D7A7", "#A9CFDD", "#5E97A8", "#3F6F78", "#2D5560", "#1F4048"],
  sapa: ["#DCEBF0", "#B9D7DE", "#7FA889", "#5E8C5E", "#477A43", "#C9B45C"],
  hoian: ["#F4B46B", "#8E5A86", "#3E3A5C", "#2B2742", "#F2C14E", "#D9432F"],
  dalat: ["#E3ECEF", "#C3D6DA", "#6F9A8C", "#4C7A69", "#2F5A4A", "#9CC3C9"],
  phuquoc: ["#9FD8EA", "#D8F0F5", "#2E9CB5", "#1C7F98", "#F0DDB0", "#3E7B46"],
  hanoi: ["#F6E1C4", "#E9C99E", "#8FB8A8", "#6E9C8B", "#B5523B", "#47705C"],
} as const;

type SceneKey = keyof typeof PALETTES;
type Palette = (typeof PALETTES)[SceneKey];

const KEYS = Object.keys(PALETTES) as SceneKey[];
const range = (count: number) => Array.from({ length: count }, (_, index) => index);

const ART: Record<SceneKey, (c: Palette, s: number) => ReactNode> = {
  halong: (c, s) => (
    <>
      <circle cx={300 - s} cy="60" r="22" fill="#FFF3D6" opacity=".8" />
      <path
        d="M0 170 L30 90 Q45 70 60 95 L80 170Z M90 170 L120 60 Q140 40 155 70 L175 170Z M220 170 L250 80 Q268 58 285 85 L300 170Z M310 170 L340 100 Q352 84 366 104 L390 170Z"
        fill={c[2]}
      />
      <path
        d="M-10 185 L40 110 Q58 92 72 116 L110 185Z M150 185 L190 95 Q210 70 228 100 L260 185Z M330 185 L360 120 Q372 104 384 122 L410 185Z"
        fill={c[3]}
      />
      <rect y="180" width="400" height="70" fill={c[4]} />
      <path d="M0 196 H400 M0 214 H400" stroke={c[0]} strokeOpacity=".25" />
      <path d={`M${170 + s} 205 h46 l-8 10 h-30z`} fill={c[5]} />
      <path d={`M${190 + s} 205 v-26 l16 22z`} fill="#F7EAD0" />
    </>
  ),
  sapa: (c, s) => (
    <>
      <path d="M0 120 L70 60 L130 100 L210 40 L290 95 L350 65 L400 90 V250 H0Z" fill={c[2]} />
      <path d="M0 150 Q100 110 200 140 T400 130 V250 H0Z" fill={c[3]} />
      {range(6).map((i) => (
        <path
          key={i}
          d={`M0 ${165 + i * 15} Q100 ${145 + i * 15 - s / 4} 200 ${170 + i * 14} T400 ${160 + i * 15} V${172 + i * 15} Q300 ${178 + i * 15} 200 ${182 + i * 14} T0 ${177 + i * 15}Z`}
          fill={i % 2 ? c[4] : c[5]}
          opacity=".9"
        />
      ))}
    </>
  ),
  hoian: (c, s) => (
    <>
      <circle cx={80 + s} cy="70" r="26" fill="#FFD89A" opacity=".85" />
      {range(7).map((i) => {
        const o = (i % 3) * 8;
        return (
          <g key={i} transform={`translate(${i * 58 - 6},0)`}>
            <rect y={118 + o} width="52" height={70 - o} fill={c[2]} />
            <path d={`M-6 ${120 + o} L26 ${100 + o} L58 ${120 + o}Z`} fill={c[3]} />
            <rect x="8" y="150" width="12" height="16" fill={c[4]} opacity=".8" />
            <rect x="30" y="150" width="12" height="16" fill={c[4]} opacity=".8" />
          </g>
        );
      })}
      {range(9).map((i) => (
        <circle key={i} cx={20 + i * 45} cy={112 + (i % 2) * 8} r="7" fill={i % 3 ? c[4] : c[5]} />
      ))}
      <path d={`M0 108 Q200 ${92 + s / 3} 400 108`} stroke="#2B2742" fill="none" />
      <rect y="188" width="400" height="62" fill={c[3]} />
      {range(5).map((i) => (
        <rect key={i} x={30 + i * 80} y={200 + (i % 2) * 14} width="26" height="3" fill={c[4]} opacity=".7" />
      ))}
    </>
  ),
  dalat: (c, s) => (
    <>
      <path d="M0 130 Q80 90 160 120 T320 100 T400 115 V250 H0Z" fill={c[2]} />
      <path d="M0 160 Q120 130 220 155 T400 145 V250 H0Z" fill={c[3]} />
      {range(10).map((i) => (
        <path key={i} d={`M${12 + i * 40 + (i % 2) * 8} ${178 - (i % 3) * 10} l12 -44 l12 44z`} fill={c[4]} />
      ))}
      <path d="M0 196 Q200 186 400 198 V250 H0Z" fill={c[5]} />
      <path d={`M${120 + s} 212 h60`} stroke="#fff" strokeOpacity=".6" />
    </>
  ),
  phuquoc: (c, s) => (
    <>
      <circle cx={320 - s} cy="56" r="20" fill="#FFF6D8" />
      <rect y="140" width="400" height="60" fill={c[2]} />
      <path d="M0 150 H400 M0 168 H400" stroke="#fff" strokeOpacity=".3" />
      <rect y="182" width="400" height="20" fill={c[3]} opacity=".6" />
      <path d="M0 196 Q200 180 400 198 V250 H0Z" fill={c[4]} />
      <path d={`M${70 + s} 240 Q${84 + s} 180 ${104 + s} 130`} stroke="#7A5A3A" strokeWidth="6" fill="none" />
      {range(5).map((i) => (
        <path
          key={i}
          d={`M${104 + s} 130 q${-40 + i * 20} ${-8 + Math.abs(i - 2) * 8} ${-60 + i * 30} ${20 + Math.abs(i - 2) * 6}`}
          stroke={c[5]}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </>
  ),
  hanoi: (c, s) => (
    <>
      <path d="M0 140 Q60 110 120 135 T260 125 T400 135 V250 H0Z" fill={c[3]} />
      <rect y="160" width="400" height="90" fill={c[2]} />
      <path d="M0 178 H400 M0 200 H400" stroke="#fff" strokeOpacity=".3" />
      <g transform={`translate(${190 + s / 2},150)`}>
        <rect x="-26" y="0" width="52" height="16" fill="#D9C7A4" />
        <rect x="-18" y="-16" width="36" height="16" fill="#D9C7A4" />
        <rect x="-11" y="-30" width="22" height="14" fill="#D9C7A4" />
        <path d="M-32 0 h64 M-24 -16 h48 M-16 -30 h32" stroke={c[4]} strokeWidth="4" />
        <path d="M0 -44 v14" stroke={c[4]} strokeWidth="3" />
      </g>
      {range(4).map((i) => (
        <circle key={i} cx={30 + i * 110} cy={128 - (i % 2) * 6} r={22 + (i % 2) * 6} fill={c[5]} />
      ))}
    </>
  ),
};

/**
 * Destinations without their own artwork get a stable one picked from the id.
 * A missing id gets the first scene: the picture is decoration and must not
 * break the page when the backend leaves it out.
 */
function sceneKeyFor(destinationId = ""): SceneKey {
  if ((KEYS as string[]).includes(destinationId)) return destinationId as SceneKey;
  const hash = [...destinationId].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return KEYS[hash % KEYS.length];
}

type SceneProps = {
  destinationId?: string;
  /** 0–2: shifts sun, boat and terraces so cards of one place differ. */
  variant?: number;
  /** Unique on the page: names the SVG gradient. */
  uid: string;
  className?: string;
};

/** Decorative: the card or heading next to it already names the place. */
export function Scene({ destinationId, variant = 0, uid, className }: SceneProps) {
  const key = sceneKeyFor(destinationId);
  const palette = PALETTES[key];
  const gradientId = `scene-${uid}`;
  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={cn("block size-full", className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette[0]} />
          <stop offset="1" stopColor={palette[1]} />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${gradientId})`} />
      {ART[key](palette, variant * 23)}
    </svg>
  );
}
