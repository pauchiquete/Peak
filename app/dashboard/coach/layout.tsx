import type { ReactNode } from "react";
import { loadCoachAccess } from "@/lib/coach-access";
import { isPilatesCoachSlug } from "@/lib/pilates";
import { createClient } from "@/lib/supabase/server";

export default async function CoachLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return children;

  const { profile } = await loadCoachAccess(supabase, user.id, user.email);
  return profile?.role === "coach" && isPilatesCoachSlug(profile.coach_slug)
    ? <div className="pilates-theme">{children}</div>
    : children;
}
