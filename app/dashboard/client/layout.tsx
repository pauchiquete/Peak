import type { ReactNode } from "react";
import { getAssignedCoachSlug, isPilatesCoachSlug } from "@/lib/pilates";
import { createClient } from "@/lib/supabase/server";

export default async function ClientLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return children;

  const { data: client } = await supabase
    .from("clients")
    .select("coach_id")
    .eq("user_id", user.id)
    .maybeSingle();
  const coachSlug = await getAssignedCoachSlug(supabase, client?.coach_id);

  return isPilatesCoachSlug(coachSlug)
    ? <div className="pilates-theme">{children}</div>
    : children;
}
