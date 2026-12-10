import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

type TemplateExerciseRow = {
  exercise_id: string;
  position: number;
  sets: string | null;
  reps: string | null;
  exercise_duration?: string | null;
  weight: string | null;
  rest: string | null;
  rir: string | null;
  notes: string | null;
  series_group_id: string | null;
};

function isMissingDurationColumn(error: { code?: string; message: string } | null) {
  return Boolean(
    error &&
      (error.code === "42703" || error.code === "PGRST204") &&
      error.message.includes("exercise_duration")
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const clientId = String(body.client_id ?? "").trim();
    const templateId = String(body.template_id ?? "").trim();
    const dayOfWeek = String(body.day_of_week ?? "").trim();

    if (!clientId || !templateId) {
      return NextResponse.json(
        { error: "Faltan datos para aplicar la plantilla." },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json(
        { error: "No hay sesión activa." },
        { status: 401 }
      );
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "coach") {
      return NextResponse.json(
        { error: "Solo el coach puede aplicar plantillas." },
        { status: 403 }
      );
    }

    const { data: client } = await supabase
      .from("clients")
      .select("id")
      .eq("id", clientId)
      .eq("coach_id", user.id)
      .single();

    if (!client) {
      return NextResponse.json(
        { error: "Cliente no encontrado." },
        { status: 404 }
      );
    }

    const { data: template } = await supabase
      .from("routine_templates")
      .select("id, name, notes")
      .eq("id", templateId)
      .eq("coach_id", user.id)
      .single();

    if (!template) {
      return NextResponse.json(
        { error: "Plantilla no encontrada." },
        { status: 404 }
      );
    }

    const exercisesWithDurationResult = await supabase
      .from("routine_template_exercises")
      .select(
        "exercise_id, position, sets, reps, exercise_duration, weight, rest, rir, notes, series_group_id"
      )
      .eq("template_id", templateId)
      .order("position", { ascending: true });

    let templateExercises = (exercisesWithDurationResult.data ??
      []) as TemplateExerciseRow[];
    let templateExercisesError = exercisesWithDurationResult.error;

    if (isMissingDurationColumn(templateExercisesError)) {
      const legacyExercisesResult = await supabase
        .from("routine_template_exercises")
        .select(
          "exercise_id, position, sets, reps, weight, rest, rir, notes, series_group_id"
        )
        .eq("template_id", templateId)
        .order("position", { ascending: true });

      templateExercises = (legacyExercisesResult.data ??
        []) as TemplateExerciseRow[];
      templateExercisesError = legacyExercisesResult.error;
    }

    if (templateExercisesError) {
      return NextResponse.json(
        { error: templateExercisesError.message },
        { status: 400 }
      );
    }

    const { data: workoutDay, error: workoutDayError } = await supabase
      .from("workout_days")
      .insert({
        client_id: clientId,
        coach_id: user.id,
        title: template.name,
        day_of_week: dayOfWeek || null,
        notes: template.notes || null,
      })
      .select("*")
      .single();

    if (workoutDayError || !workoutDay) {
      return NextResponse.json(
        {
          error:
            workoutDayError?.message ??
            "No se pudo crear el día de entrenamiento.",
        },
        { status: 400 }
      );
    }

    if ((templateExercises ?? []).length > 0) {
      const appliedSeriesGroupIds = new Map<string, string>();

      const rows = templateExercises!.map((item) => ({
        workout_day_id: workoutDay.id,
        exercise_id: item.exercise_id,
        position: item.position,
        sets: item.sets,
        reps: item.reps,
        ...(item.exercise_duration
          ? { exercise_duration: item.exercise_duration }
          : {}),
        weight: item.weight,
        rest: item.rest,
        rir: item.rir,
        notes: item.notes,
        series_group_id: item.series_group_id
          ? (() => {
              const existingGroupId = appliedSeriesGroupIds.get(
                item.series_group_id
              );

              if (existingGroupId) return existingGroupId;

              const newGroupId = crypto.randomUUID();
              appliedSeriesGroupIds.set(item.series_group_id, newGroupId);
              return newGroupId;
            })()
          : null,
      }));

      const { error: insertExercisesError } = await supabase
        .from("workout_exercises")
        .insert(rows);

      if (insertExercisesError) {
        const { error: cleanupError } = await supabase
          .from("workout_days")
          .delete()
          .eq("id", workoutDay.id)
          .eq("client_id", clientId)
          .eq("coach_id", user.id);

        return NextResponse.json(
          {
            error: cleanupError
              ? `${insertExercisesError.message} También fue necesario revisar manualmente el día de rutina que se intentó crear.`
              : insertExercisesError.message,
          },
          { status: 400 }
        );
      }
    }

    return NextResponse.json({
      ok: true,
      workout_day_id: workoutDay.id,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Error inesperado aplicando plantilla.",
      },
      { status: 500 }
    );
  }
}
