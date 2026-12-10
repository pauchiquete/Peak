-- Duración opcional por ejercicio para rutinas y plantillas.
-- Es un cambio aditivo: los registros existentes conservan todos sus datos y
-- quedan con exercise_duration = null hasta que el coach indique un valor.

begin;

alter table public.workout_exercises
  add column if not exists exercise_duration text;

alter table public.routine_template_exercises
  add column if not exists exercise_duration text;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'workout_exercises_duration_length_check'
      and conrelid = 'public.workout_exercises'::regclass
  ) then
    alter table public.workout_exercises
      add constraint workout_exercises_duration_length_check
      check (
        exercise_duration is null
        or char_length(exercise_duration) <= 50
      );
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'routine_template_exercises_duration_length_check'
      and conrelid = 'public.routine_template_exercises'::regclass
  ) then
    alter table public.routine_template_exercises
      add constraint routine_template_exercises_duration_length_check
      check (
        exercise_duration is null
        or char_length(exercise_duration) <= 50
      );
  end if;
end
$$;

comment on column public.workout_exercises.exercise_duration is
  'Duración opcional del ejercicio, por ejemplo 30 s o 1 min; es distinta del descanso entre series.';

comment on column public.routine_template_exercises.exercise_duration is
  'Duración opcional del ejercicio en la plantilla; se copia al asignar la rutina.';

notify pgrst, 'reload schema';

commit;
