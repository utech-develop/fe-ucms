import type { Avatar } from "../types/explorer";
const tones = {
  chestnut: "#A8743F",
  white: "#F2EEE6",
  red: "#C0392B",
  light: "#f6d3b3",
  medium: "#e8b98f",
  tan: "#c98e62",
  brown: "#8d5a3b",
  black: "#282520",
  silver: "#aaa7a0",
  green: "var(--primary)",
  blue: "#356b92",
  gold: "#c19241",
};
export function Portrait({ avatar: a, size = 120 }: { avatar: Avatar; size?: number }) {
  const skin = tones[a.skin],
    shirt = tones[a.shirt],
    hair = tones[a.hairColor];
  return (
    <svg aria-hidden="true" width={size} viewBox="0 0 120 150">
      {a.gear === "bag" && <rect x="24" y="65" width="72" height="53" rx="14" fill={hair} />}
      <path d="M47 106v32m26-32v32" stroke="var(--foreground)" strokeWidth="12" strokeLinecap="round" />
      <path d="M40 69 27 99m53-30 13 30" stroke={skin} strokeWidth="11" strokeLinecap="round" />
      <path d={a.outfit === "aodai" ? "M41 63Q60 58 79 63l9 66H32Z" : "M40 64Q60 56 80 64l3 47H37Z"} fill={shirt} />
      {a.outfit === "floral" &&
        [
          [48, 76],
          [66, 74],
          [56, 90],
          [72, 96],
          [46, 104],
        ].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill={tones.white} />)}
      {a.outfit === "jacket" && <path d="M60 64v46m-11-46 11 10 11-10" fill="none" stroke="white" />}
      {a.hair === "long" && <ellipse cx="60" cy="50" rx="25" ry="31" fill={hair} />}
      <circle cx="60" cy="43" r="23" fill={skin} />
      <path d="M37 42q-1-31 23-28 24 0 23 28-20-25-46 0" fill={hair} />
      {a.hair === "bun" && <circle cx="56" cy="13" r="10" fill={hair} />}
      {a.hair === "curly" &&
        [40, 49, 59, 69, 79].map((x, i) => <circle key={x} cx={x} cy={26 + Math.abs(i - 2) * 3} r="8" fill={hair} />)}
      <g fill="var(--foreground)">
        <circle cx="51" cy="43" r="2" />
        <circle cx="69" cy="43" r="2" />
      </g>
      <path d="M54 51q6 7 12 0" fill="none" stroke="var(--foreground)" strokeWidth="2" />
      {a.hat === "bucket" && (
        <g fill={tones.gold}>
          <path d="M40 31Q42 12 60 13Q79 13 80 31Z" />
          <ellipse cx="60" cy="33" rx="30" ry="5" />
        </g>
      )}
      {a.hat === "nonla" && <path d="M25 32 60 4l35 28Z" fill={tones.gold} />}
      {a.hat === "cap" && <path d="M36 32q1-32 39-16l8 10h15v6Z" fill={shirt} />}
      {a.gear === "camera" && (
        <g>
          <path d="m45 65 15 20 15-20" fill="none" stroke={hair} />
          <rect x="50" y="82" width="20" height="14" rx="3" fill={hair} />
          <circle cx="60" cy="89" r="4" fill={tones.silver} />
        </g>
      )}
    </svg>
  );
}
