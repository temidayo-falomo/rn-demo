import { useEffect, useState } from "react";

import { useAuthSession } from "@/contexts/auth-session";
import {
  formatMemberSince,
  formatProfileAddress,
  getDisplayName,
  getInitials,
} from "@/lib/profile";
import { supabase } from "@/lib/supabase";

type ProfileRow = {
  username: string | null;
  website: string | null;
};

export function useProfile() {
  const { session, loading: sessionLoading } = useAuthSession();
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [loading, setLoading] = useState(true);

  const userId = session?.user.id;
  const email = session?.user.email;

  useEffect(() => {
    if (!userId) {
      setProfile(null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadProfile() {
      setLoading(true);

      const { data, error } = await supabase
        .from("profiles")
        .select("username, website")
        .eq("id", userId)
        .maybeSingle();

      if (!cancelled) {
        if (!error) {
          setProfile(data);
        }
        setLoading(false);
      }
    }

    loadProfile();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const username = profile?.username ?? "";

  return {
    loading: sessionLoading || loading,
    email,
    username,
    displayName: getDisplayName(username, email),
    initials: getInitials(username, email),
    address: formatProfileAddress(),
    memberSince: session?.user.created_at
      ? formatMemberSince(session.user.created_at)
      : "",
  };
}
