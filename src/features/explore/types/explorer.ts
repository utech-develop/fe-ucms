export const styles = {
  skin: ["light", "medium", "tan", "brown"],
  hair: ["short", "long", "bun", "curly"],
  hairColor: ["black", "brown", "chestnut", "silver"],
  outfit: ["tee", "aodai", "jacket", "floral"],
  shirt: ["green", "blue", "gold", "red", "white"],
  hat: ["none", "cap", "nonla", "bucket"],
  gear: ["none", "bag", "camera"],
} as const;
export type Avatar = { name: string } & { [K in keyof typeof styles]: (typeof styles)[K][number] };
export const initialAvatar: Avatar = {
  name: "",
  skin: "medium",
  hair: "short",
  hairColor: "black",
  outfit: "tee",
  shirt: "green",
  hat: "nonla",
  gear: "bag",
};
export type Progress = { avatar: Avatar; visits: Record<string, string>; last: string };
export const empty: Progress = { avatar: initialAvatar, visits: {}, last: "" };
export function distanceKm(lat: number, lon: number, place: { lat: number; lon: number }) {
  const rad = Math.PI / 180;
  const chord =
    Math.sin(((place.lat - lat) * rad) / 2) ** 2 +
    Math.cos(lat * rad) * Math.cos(place.lat * rad) * Math.sin(((place.lon - lon) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(chord)));
}

export function rankTravellers<T extends { score: number; last: string }>(entries: T[]) {
  return entries
    .filter((player) => player.score > 0)
    .sort((a, b) => b.score - a.score || a.last.localeCompare(b.last))
    .map((player, index) => ({ ...player, rank: index + 1 }));
}
