import "server-only";
import { places, players, vietnamOutline } from "@/mock-data/exploration";
export async function exploreCatalog() {
  return { places, players, outline: vietnamOutline };
}
export type ExploreCatalog = Awaited<ReturnType<typeof exploreCatalog>>;
