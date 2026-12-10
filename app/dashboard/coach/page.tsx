import { redirect } from "next/navigation";
import CoachDashboardContent from "@/components/dashboard/coach/CoachDashboardContent";
import { loadCoachAccess } from "@/lib/coach-access";
import { loadEffectiveExercises } from "@/lib/coach-exercises";
import { isPilatesCoachSlug } from "@/lib/pilates";
import { createClient } from "@/lib/supabase/server";

export default async function CoachDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { profile, setupRequired } = await loadCoachAccess(
    supabase,
    user.id,
    user.email
  );

  if (profile?.role !== "coach") {
    redirect("/dashboard/client");
  }

  const [{ count: clientsCount }, exerciseLibrary, { count: templatesCount }] =
    await Promise.all([
      supabase.from("clients").select("*", { count: "exact", head: true }).eq("coach_id", user.id),
      loadEffectiveExercises(supabase, user.id),
      supabase.from("routine_templates").select("*", { count: "exact", head: true }).eq("coach_id", user.id),
    ]);

  return (
    <CoachDashboardContent
      name={profile.full_name || "coach"}
      clientsCount={clientsCount ?? 0}
      templatesCount={templatesCount ?? 0}
      exercisesCount={exerciseLibrary.catalog.length}
      isHeadCoach={profile.is_head_coach}
      setupRequired={setupRequired || exerciseLibrary.setupRequired}
      isPilates={isPilatesCoachSlug(profile.coach_slug)}
    />
  );
}
