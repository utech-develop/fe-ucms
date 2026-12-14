"use client";
import { useEffect, useSyncExternalStore } from "react";
import { useCurrentUser } from "@/shared/auth";
import { empty, type Progress } from "../types/explorer";
const profiles = new Map<string, Progress>();
const listeners = new Set<() => void>();
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
export function useProgress() {
  const { user } = useCurrentUser();
  const key = user?.id ?? "guest";
  const current = useSyncExternalStore(
    subscribe,
    () => profiles.get(key) ?? empty,
    () => empty,
  );
  useEffect(() => {
    const guest = profiles.get("guest");
    if (!user?.id || !guest) return;
    const existing = profiles.get(user.id) ?? empty;
    const visits = { ...guest.visits, ...existing.visits };
    for (const [id, at] of Object.entries(guest.visits)) {
      if (at < visits[id]) visits[id] = at;
    }
    profiles.set(user.id, {
      avatar: existing.avatar.name ? existing.avatar : guest.avatar,
      visits,
      last: guest.last || existing.last,
    });
    profiles.delete("guest");
    listeners.forEach((fn) => fn());
  }, [user?.id]);
  function update(change: (value: Progress) => Progress) {
    profiles.set(key, change(profiles.get(key) ?? empty));
    listeners.forEach((fn) => fn());
  }
  return { current, update, user };
}
