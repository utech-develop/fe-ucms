"use client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCurrentUser } from "@/shared/auth";
type Profile = { name: string; phone: string };
export function useContactProfile() {
  const { user, status } = useCurrentUser(),
    client = useQueryClient();
  const key = ["contact-profile", user?.id ?? "guest"];
  const query = useQuery({
    queryKey: key,
    queryFn: async (): Promise<Profile> => ({ name: user?.name ?? "", phone: "" }),
    enabled: !!user,
    staleTime: Infinity,
    gcTime: Infinity,
  });
  return { user, status, profile: query.data, save: (p: Profile) => client.setQueryData(key, p) };
}
