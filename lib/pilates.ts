import type { SupabaseClient } from "@supabase/supabase-js";

export function isPilatesCoachSlug(slug: string | null | undefined) {
  return slug === "fatima-bastida";
}

export async function getAssignedCoachSlug(
  supabase: SupabaseClient,
  coachId: string | null | undefined
) {
  if (!coachId) return null;

  const { data } = await supabase
    .from("profiles")
    .select("coach_slug")
    .eq("id", coachId)
    .eq("role", "coach")
    .maybeSingle();

  return typeof data?.coach_slug === "string" ? data.coach_slug : null;
}
