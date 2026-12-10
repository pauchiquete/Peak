"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import CoachDashboardContent from "@/components/dashboard/coach/CoachDashboardContent";
import ClientRoutineView from "@/components/dashboard/clients/ClientRoutineView";
import type {
  WorkoutCalendarEntry,
  WorkoutCompletionEntry,
} from "@/lib/workout-calendar";

type PreviewView = "coach" | "cliente" | "editor";

type PilatesPreviewProps = {
  view: PreviewView;
};

type EditorExercise = {
  id: string;
  name: string;
  focus: string;
  duration: string;
  repetitions: string;
  rest: string;
};

type EditorDay = {
  id: string;
  label: string;
  title: string;
  duration: string;
  exercises: EditorExercise[];
};

const PREVIEW_TODAY = "2026-12-10";
const PREVIEW_CLIENT_ID = "preview-client-pilates";

const PILATES_DAYS = [
  {
    id: "preview-day-monday",
    title: "Control & Core",
    day_of_week: "Lunes",
    notes:
      "Sesión de Reformer enfocada en respiración, control lumbo-pélvico y estabilidad del centro. Muévete sin prisa y mantén la caja torácica conectada.",
    created_at: "2026-10-20T15:00:00.000Z",
    schedule_started_on: "2026-11-01",
    exercises: [
      {
        id: "preview-workout-imprint",
        workout_day_id: "preview-day-monday",
        exercise_id: "preview-exercise-imprint",
        position: 1,
        sets: "2",
        reps: "6 respiraciones",
        weight: null,
        rest: "30 s",
        rir: null,
        notes:
          "Exhala para conectar el abdomen profundo sin perder la neutralidad de pelvis.",
        series_group_id: null,
        exercise_duration: "5 min",
        exercise: {
          id: "preview-exercise-imprint",
          name: "Respiración lateral + Imprint",
          muscle_group: "Centro",
          body_region: "Core",
          video_url: null,
        },
      },
      {
        id: "preview-workout-footwork",
        workout_day_id: "preview-day-monday",
        exercise_id: "preview-exercise-footwork",
        position: 2,
        sets: "3",
        reps: "10",
        weight: null,
        rest: "40 s",
        rir: null,
        notes:
          "Talones, puntas y posición Pilates. Mantén el sacro pesado sobre el carro.",
        series_group_id: null,
        exercise_duration: "10 min",
        exercise: {
          id: "preview-exercise-footwork",
          name: "Footwork en Reformer",
          muscle_group: "Piernas",
          body_region: "Tren inferior",
          video_url: null,
        },
      },
      {
        id: "preview-workout-plank",
        workout_day_id: "preview-day-monday",
        exercise_id: "preview-exercise-plank",
        position: 3,
        sets: "3",
        reps: "1",
        weight: null,
        rest: "15 s",
        rir: null,
        notes:
          "Empuja el suelo, mantén hombros estables y respira sin perder la línea del cuerpo.",
        series_group_id: null,
        exercise_duration: "30 s",
        exercise: {
          id: "preview-exercise-plank",
          name: "Plancha",
          muscle_group: "Centro",
          body_region: "Cuerpo completo",
          video_url: null,
        },
      },
      {
        id: "preview-workout-hundred",
        workout_day_id: "preview-day-monday",
        exercise_id: "preview-exercise-hundred",
        position: 3,
        sets: "1",
        reps: "10 ciclos",
        weight: null,
        rest: "30 s",
        rir: null,
        notes: "Cinco pulsos al inhalar y cinco al exhalar.",
        series_group_id: "preview-core-flow",
        exercise_duration: "5 min",
        exercise: {
          id: "preview-exercise-hundred",
          name: "The Hundred",
          muscle_group: "Centro",
          body_region: "Core",
          video_url: null,
        },
      },
      {
        id: "preview-workout-coordination",
        workout_day_id: "preview-day-monday",
        exercise_id: "preview-exercise-coordination",
        position: 4,
        sets: "3",
        reps: "6",
        weight: null,
        rest: "30 s",
        rir: null,
        notes: "Extiende brazos y piernas sin perder la flexión torácica.",
        series_group_id: "preview-core-flow",
        exercise_duration: "6 min",
        exercise: {
          id: "preview-exercise-coordination",
          name: "Coordination",
          muscle_group: "Centro",
          body_region: "Cuerpo completo",
          video_url: null,
        },
      },
      {
        id: "preview-workout-mermaid",
        workout_day_id: "preview-day-monday",
        exercise_id: "preview-exercise-mermaid",
        position: 5,
        sets: "2",
        reps: "5 por lado",
        weight: null,
        rest: "Sin pausa",
        rir: null,
        notes: "Prioriza longitud lateral antes de rotar el torso.",
        series_group_id: null,
        exercise_duration: "8 min",
        exercise: {
          id: "preview-exercise-mermaid",
          name: "Mermaid",
          muscle_group: "Movilidad",
          body_region: "Columna",
          video_url: null,
        },
      },
    ],
  },
  {
    id: "preview-day-wednesday",
    title: "Movilidad & Postura",
    day_of_week: "Miércoles",
    notes:
      "Trabajo suave de movilidad torácica, cintura escapular y cadera. La meta es terminar con más espacio y mejor postura.",
    created_at: "2026-10-20T15:00:00.000Z",
    schedule_started_on: "2026-11-01",
    exercises: [
      {
        id: "preview-workout-cat-stretch",
        workout_day_id: "preview-day-wednesday",
        exercise_id: "preview-exercise-cat-stretch",
        position: 1,
        sets: "2",
        reps: "8",
        weight: null,
        rest: "30 s",
        rir: null,
        notes: "Articula la columna vértebra por vértebra.",
        series_group_id: null,
        exercise_duration: "7 min",
        exercise: {
          id: "preview-exercise-cat-stretch",
          name: "Cat Stretch en Reformer",
          muscle_group: "Movilidad",
          body_region: "Columna",
          video_url: null,
        },
      },
      {
        id: "preview-workout-chest-expansion",
        workout_day_id: "preview-day-wednesday",
        exercise_id: "preview-exercise-chest-expansion",
        position: 2,
        sets: "3",
        reps: "8",
        weight: null,
        rest: "40 s",
        rir: null,
        notes: "Clavículas amplias y cuello largo durante todo el recorrido.",
        series_group_id: null,
        exercise_duration: "8 min",
        exercise: {
          id: "preview-exercise-chest-expansion",
          name: "Chest Expansion",
          muscle_group: "Postura",
          body_region: "Tren superior",
          video_url: null,
        },
      },
      {
        id: "preview-workout-side-splits",
        workout_day_id: "preview-day-wednesday",
        exercise_id: "preview-exercise-side-splits",
        position: 3,
        sets: "2",
        reps: "6",
        weight: null,
        rest: "45 s",
        rir: null,
        notes: "Mantén ambos lados de la pelvis a la misma altura.",
        series_group_id: null,
        exercise_duration: "10 min",
        exercise: {
          id: "preview-exercise-side-splits",
          name: "Side Splits",
          muscle_group: "Cadera",
          body_region: "Tren inferior",
          video_url: null,
        },
      },
      {
        id: "preview-workout-swan",
        workout_day_id: "preview-day-wednesday",
        exercise_id: "preview-exercise-swan",
        position: 4,
        sets: "3",
        reps: "5",
        weight: null,
        rest: "40 s",
        rir: null,
        notes: "Crece hacia delante antes de extender la columna.",
        series_group_id: null,
        exercise_duration: "8 min",
        exercise: {
          id: "preview-exercise-swan",
          name: "Swan Prep",
          muscle_group: "Espalda",
          body_region: "Columna",
          video_url: null,
        },
      },
    ],
  },
  {
    id: "preview-day-friday",
    title: "Fuerza Integral Reformer",
    day_of_week: "Viernes",
    notes:
      "Una sesión dinámica de cuerpo completo. Calidad de movimiento primero y control durante todo el recorrido.",
    created_at: "2026-10-20T15:00:00.000Z",
    schedule_started_on: "2026-11-01",
    exercises: [
      {
        id: "preview-workout-long-stretch",
        workout_day_id: "preview-day-friday",
        exercise_id: "preview-exercise-long-stretch",
        position: 1,
        sets: "3",
        reps: "6",
        weight: null,
        rest: "45 s",
        rir: null,
        notes: "Empuja el carriage desde hombros estables y glúteos activos.",
        series_group_id: "preview-strength-flow",
        exercise_duration: "8 min",
        exercise: {
          id: "preview-exercise-long-stretch",
          name: "Long Stretch",
          muscle_group: "Cuerpo completo",
          body_region: "Cuerpo completo",
          video_url: null,
        },
      },
      {
        id: "preview-workout-elephant",
        workout_day_id: "preview-day-friday",
        exercise_id: "preview-exercise-elephant",
        position: 2,
        sets: "3",
        reps: "8",
        weight: null,
        rest: "40 s",
        rir: null,
        notes: "Abdomen profundo activo y talones pesados.",
        series_group_id: "preview-strength-flow",
        exercise_duration: "7 min",
        exercise: {
          id: "preview-exercise-elephant",
          name: "Elephant",
          muscle_group: "Cadena posterior",
          body_region: "Cuerpo completo",
          video_url: null,
        },
      },
      {
        id: "preview-workout-knee-stretch",
        workout_day_id: "preview-day-friday",
        exercise_id: "preview-exercise-knee-stretch",
        position: 3,
        sets: "3",
        reps: "10",
        weight: null,
        rest: "45 s",
        rir: null,
        notes: "El torso no cambia mientras las piernas mueven el carro.",
        series_group_id: "preview-strength-flow",
        exercise_duration: "8 min",
        exercise: {
          id: "preview-exercise-knee-stretch",
          name: "Knee Stretches",
          muscle_group: "Centro",
          body_region: "Cuerpo completo",
          video_url: null,
        },
      },
      {
        id: "preview-workout-feet-straps",
        workout_day_id: "preview-day-friday",
        exercise_id: "preview-exercise-feet-straps",
        position: 4,
        sets: "2",
        reps: "8 + 8 círculos",
        weight: null,
        rest: "45 s",
        rir: null,
        notes: "Mantén pelvis neutra y tensión constante en las correas.",
        series_group_id: null,
        exercise_duration: "10 min",
        exercise: {
          id: "preview-exercise-feet-straps",
          name: "Feet in Straps",
          muscle_group: "Cadera",
          body_region: "Tren inferior",
          video_url: null,
        },
      },
    ],
  },
];

const PILATES_COMPLETIONS: WorkoutCompletionEntry[] = [
  ["preview-day-wednesday", "2026-12-02"],
  ["preview-day-friday", "2026-12-04"],
  ["preview-day-monday", "2026-12-07"],
  ["preview-day-wednesday", "2026-12-09"],
].map(([workoutDayId, completedOn]) => ({
  id: `preview-completion-${completedOn}`,
  client_id: PREVIEW_CLIENT_ID,
  workout_day_id: workoutDayId,
  completed_on: completedOn,
  created_at: `${completedOn}T18:30:00.000Z`,
}));

const PILATES_CALENDAR_HISTORY: WorkoutCalendarEntry[] = [
  {
    id: "preview-history-2026-12-02",
    client_id: PREVIEW_CLIENT_ID,
    workout_day_id: "preview-day-wednesday",
    workout_title: "Movilidad & Postura",
    day_of_week: "Miércoles",
    scheduled_on: "2026-12-02",
    completed_at: "2026-12-02T18:30:00.000Z",
    created_at: "2026-12-02T18:30:00.000Z",
  },
  {
    id: "preview-history-2026-12-04",
    client_id: PREVIEW_CLIENT_ID,
    workout_day_id: "preview-day-friday",
    workout_title: "Fuerza Integral Reformer",
    day_of_week: "Viernes",
    scheduled_on: "2026-12-04",
    completed_at: "2026-12-04T19:10:00.000Z",
    created_at: "2026-12-04T19:10:00.000Z",
  },
  {
    id: "preview-history-2026-12-07",
    client_id: PREVIEW_CLIENT_ID,
    workout_day_id: "preview-day-monday",
    workout_title: "Control & Core",
    day_of_week: "Lunes",
    scheduled_on: "2026-12-07",
    completed_at: "2026-12-07T17:45:00.000Z",
    created_at: "2026-12-07T17:45:00.000Z",
  },
  {
    id: "preview-history-2026-12-09",
    client_id: PREVIEW_CLIENT_ID,
    workout_day_id: "preview-day-wednesday",
    workout_title: "Movilidad & Postura",
    day_of_week: "Miércoles",
    scheduled_on: "2026-12-09",
    completed_at: "2026-12-09T18:05:00.000Z",
    created_at: "2026-12-09T18:05:00.000Z",
  },
];

const INITIAL_EDITOR_DAYS: EditorDay[] = [
  {
    id: "editor-monday",
    label: "Lunes",
    title: "Control & Core",
    duration: "55 min",
    exercises: [
      {
        id: "editor-footwork",
        name: "Footwork en Reformer",
        focus: "Piernas · alineación",
        duration: "10 min",
        repetitions: "3 × 10",
        rest: "40 s",
      },
      {
        id: "editor-plank",
        name: "Plancha",
        focus: "Centro · estabilidad",
        duration: "30 s",
        repetitions: "3 × 1",
        rest: "15 s",
      },
      {
        id: "editor-hundred",
        name: "The Hundred",
        focus: "Centro · respiración",
        duration: "5 min",
        repetitions: "10 ciclos",
        rest: "30 s",
      },
      {
        id: "editor-mermaid",
        name: "Mermaid",
        focus: "Movilidad lateral",
        duration: "8 min",
        repetitions: "2 × 5 por lado",
        rest: "Sin pausa",
      },
    ],
  },
  {
    id: "editor-wednesday",
    label: "Miércoles",
    title: "Movilidad & Postura",
    duration: "45 min",
    exercises: [
      {
        id: "editor-cat-stretch",
        name: "Cat Stretch en Reformer",
        focus: "Columna · movilidad",
        duration: "7 min",
        repetitions: "2 × 8",
        rest: "30 s",
      },
      {
        id: "editor-chest-expansion",
        name: "Chest Expansion",
        focus: "Postura · hombros",
        duration: "8 min",
        repetitions: "3 × 8",
        rest: "40 s",
      },
      {
        id: "editor-side-splits",
        name: "Side Splits",
        focus: "Cadera · estabilidad",
        duration: "10 min",
        repetitions: "2 × 6",
        rest: "45 s",
      },
    ],
  },
  {
    id: "editor-friday",
    label: "Viernes",
    title: "Fuerza Integral Reformer",
    duration: "60 min",
    exercises: [
      {
        id: "editor-long-stretch",
        name: "Long Stretch",
        focus: "Cuerpo completo",
        duration: "8 min",
        repetitions: "3 × 6",
        rest: "45 s",
      },
      {
        id: "editor-elephant",
        name: "Elephant",
        focus: "Cadena posterior",
        duration: "7 min",
        repetitions: "3 × 8",
        rest: "40 s",
      },
      {
        id: "editor-knee-stretches",
        name: "Knee Stretches",
        focus: "Centro · piernas",
        duration: "8 min",
        repetitions: "3 × 10",
        rest: "45 s",
      },
    ],
  },
];

const LIBRARY_EXERCISES: EditorExercise[] = [
  {
    id: "library-short-spine",
    name: "Short Spine Massage",
    focus: "Columna · articulación",
    duration: "8 min",
    repetitions: "2 × 5",
    rest: "45 s",
  },
  {
    id: "library-leg-circles",
    name: "Leg Circles",
    focus: "Cadera · control",
    duration: "6 min",
    repetitions: "2 × 8 por sentido",
    rest: "30 s",
  },
  {
    id: "library-scooter",
    name: "Scooter",
    focus: "Glúteo · equilibrio",
    duration: "7 min",
    repetitions: "3 × 8 por lado",
    rest: "40 s",
  },
];

const VIEW_LINKS: Array<{
  id: PreviewView;
  label: string;
}> = [
  { id: "coach", label: "Panel de coach" },
  { id: "cliente", label: "Vista de cliente" },
  { id: "editor", label: "Editor de rutina" },
];

function PreviewHeader({ view }: { view: PreviewView }) {
  return (
    <header id="preview-nav" className="px-4 pt-6 sm:px-8 sm:pt-8 lg:px-10">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-[var(--border)] bg-[var(--bg)]/90 shadow-[0_24px_80px_rgba(0,0,0,0.10)] backdrop-blur-2xl">
        <div className="flex flex-col gap-3 border-b border-[var(--border)] bg-[var(--surface-strong)] px-5 py-4 text-[var(--text)] sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em]">
              Vista previa local
            </span>
            <p className="text-xs font-bold">
              Datos ficticios · Ningún cambio se guarda
            </p>
          </div>
          <p className="text-xs font-black uppercase tracking-[0.18em]">
            Pilates con Fátima
          </p>
        </div>

        <nav
          aria-label="Cambiar vista previa"
          className="grid gap-2 p-3 sm:grid-cols-3 sm:p-4"
        >
          {VIEW_LINKS.map((item) => {
            const active = item.id === view;

            return (
              <Link
                key={item.id}
                href={`/vista-previa/pilates?vista=${item.id}`}
                scroll={false}
                aria-current={active ? "page" : undefined}
                className={`rounded-[22px] border px-5 py-4 transition active:scale-[0.99] ${
                  active
                    ? "border-[var(--pilates-accent)] bg-[var(--pilates-highlight)]"
                    : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-strong)]"
                }`}
              >
                <span className="block text-sm font-black text-[var(--text)]">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

function PilatesRoutineEditorPreview() {
  const [days, setDays] = useState(INITIAL_EDITOR_DAYS);
  const [selectedDayId, setSelectedDayId] = useState(INITIAL_EDITOR_DAYS[0].id);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");
  const selectedDay =
    days.find((day) => day.id === selectedDayId) ?? days[0];

  function moveExercise(exerciseId: string, direction: -1 | 1) {
    setDays((current) =>
      current.map((day) => {
        if (day.id !== selectedDay.id) return day;

        const index = day.exercises.findIndex(
          (exercise) => exercise.id === exerciseId
        );
        const target = index + direction;
        if (index === -1 || target < 0 || target >= day.exercises.length) {
          return day;
        }

        const exercises = [...day.exercises];
        [exercises[index], exercises[target]] = [
          exercises[target],
          exercises[index],
        ];

        return { ...day, exercises };
      })
    );
    setSavedMessage("Orden actualizado solo en esta vista previa.");
  }

  function addExercise(exercise: EditorExercise) {
    setDays((current) =>
      current.map((day) =>
        day.id === selectedDay.id &&
        !day.exercises.some((item) => item.id === exercise.id)
          ? { ...day, exercises: [...day.exercises, exercise] }
          : day
      )
    );
    setLibraryOpen(false);
    setSavedMessage(`${exercise.name} se agregó al borrador local.`);
  }

  function updateDuration(exerciseId: string, duration: string) {
    setDays((current) => current.map((day) =>
      day.id === selectedDay.id
        ? {
            ...day,
            exercises: day.exercises.map((exercise) =>
              exercise.id === exerciseId ? { ...exercise, duration } : exercise
            ),
          }
        : day
    ));
    setSavedMessage("");
  }

  return (
    <main className="px-4 pb-20 pt-8 text-[var(--text)] sm:px-8 lg:px-10">
      <section className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[var(--muted)]">
              Constructor de rutina
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black leading-[0.95] tracking-tight sm:text-6xl">
              Programa semanal de Pilates Reformer
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
              Organiza repeticiones, descansos y duración antes de enviar la
              rutina a Mariana.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/vista-previa/pilates?vista=cliente"
              scroll={false}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-center text-xs font-black uppercase tracking-[0.15em] hover:bg-[var(--surface-strong)]"
            >
              Ver como cliente
            </Link>
            <button
              type="button"
              onClick={() =>
                setSavedMessage("Borrador guardado en la demostración local.")
              }
              className="rounded-2xl bg-[var(--button-bg)] px-5 py-3 text-xs font-black uppercase tracking-[0.15em] text-[var(--button-text)] active:scale-95"
            >
              Guardar borrador
            </button>
          </div>
        </div>

        {savedMessage && (
          <p
            role="status"
            className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 text-sm font-bold text-emerald-700 dark:text-emerald-300"
          >
            {savedMessage}
          </p>
        )}

        <div className="mt-8 grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-4 backdrop-blur-xl">
            <p className="px-2 text-xs font-black uppercase tracking-[0.24em] text-[var(--muted)]">
              Días asignados
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-3 xl:grid-cols-1">
              {days.map((day) => {
                const selected = day.id === selectedDay.id;

                return (
                  <button
                    key={day.id}
                    type="button"
                    onClick={() => {
                      setSelectedDayId(day.id);
                      setLibraryOpen(false);
                      setSavedMessage("");
                    }}
                    aria-pressed={selected}
                    className={`rounded-[22px] border p-4 text-left transition active:scale-[0.99] ${
                      selected
                        ? "border-[var(--text)] bg-[var(--bg)]"
                        : "border-[var(--border)] hover:bg-[var(--surface-strong)]"
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--muted)]">
                      {day.label} · {day.duration}
                    </span>
                    <span className="mt-2 block text-base font-black">
                      {day.title}
                    </span>
                    <span className="mt-2 block text-xs font-bold text-[var(--muted)]">
                      {day.exercises.length} ejercicios
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-5 backdrop-blur-xl sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.25em] text-[var(--muted)]">
                  {selectedDay.label} · {selectedDay.duration}
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                  {selectedDay.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLibraryOpen((current) => !current)}
                aria-expanded={libraryOpen}
                className="rounded-2xl bg-[var(--button-bg)] px-5 py-3 text-xs font-black uppercase tracking-[0.14em] text-[var(--button-text)] active:scale-95"
              >
                {libraryOpen ? "Cerrar biblioteca" : "+ Agregar ejercicio"}
              </button>
            </div>

            {libraryOpen && (
              <div className="mt-5 rounded-[24px] border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[var(--muted)]">
                  Biblioteca Pilates
                </p>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  {LIBRARY_EXERCISES.map((exercise) => (
                    <button
                      key={exercise.id}
                      type="button"
                      onClick={() => addExercise(exercise)}
                      disabled={selectedDay.exercises.some(
                        (item) => item.id === exercise.id
                      )}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition hover:bg-[var(--surface-strong)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <span className="block font-black">{exercise.name}</span>
                      <span className="mt-2 block text-xs leading-5 text-[var(--muted)]">
                        {exercise.focus} · {exercise.duration}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <ol className="mt-6 grid gap-3">
              {selectedDay.exercises.map((exercise, index) => (
                <li
                  key={exercise.id}
                  className="rounded-[24px] border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-strong)] text-sm font-black">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-lg font-black">
                          {exercise.name}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                          {exercise.focus}
                        </p>
                        <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
                          <div className="rounded-xl border border-[var(--border)] px-3 py-2">
                            <dt className="font-black uppercase tracking-[0.1em] text-[var(--muted)]">
                              Repeticiones
                            </dt>
                            <dd className="mt-1 font-black text-[var(--text)]">
                              {exercise.repetitions}
                            </dd>
                          </div>
                          <div className="rounded-xl border border-[var(--border)] px-3 py-2">
                            <dt className="font-black uppercase tracking-[0.1em] text-[var(--muted)]">
                              Descanso
                            </dt>
                            <dd className="mt-1 font-black text-[var(--text)]">
                              {exercise.rest}
                            </dd>
                          </div>
                          <div className="min-w-0 rounded-xl border border-[var(--border)] px-3 py-2">
                            <dt className="font-black uppercase tracking-[0.1em] text-[var(--muted)]">
                              <label htmlFor={`duration-${exercise.id}`}>Duración del ejercicio</label>
                            </dt>
                            <dd className="mt-1">
                              <input
                                id={`duration-${exercise.id}`}
                                value={exercise.duration}
                                onChange={(event) => updateDuration(exercise.id, event.target.value)}
                                maxLength={50}
                                placeholder="Ej. 30 s"
                                className="w-full rounded-sm bg-transparent text-xs font-black text-[var(--text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pilates-accent)]"
                              />
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <div className="flex gap-2 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={() => moveExercise(exercise.id, -1)}
                        disabled={index === 0}
                        aria-label={`Subir ${exercise.name}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] font-black disabled:opacity-30"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() => moveExercise(exercise.id, 1)}
                        disabled={index === selectedDay.exercises.length - 1}
                        aria-label={`Bajar ${exercise.name}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] font-black disabled:opacity-30"
                      >
                        ↓
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function PilatesPreview({ view }: PilatesPreviewProps) {
  const clientDays = useMemo(() => PILATES_DAYS, []);

  return (
    <div className="pilates-theme min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <PreviewHeader view={view} />

      {view === "coach" && (
        <CoachDashboardContent
          name="Fátima"
          clientsCount={12}
          templatesCount={6}
          exercisesCount={48}
          isHeadCoach={false}
          setupRequired={false}
          isPilates
          preview
        />
      )}

      {view === "cliente" && (
        <main className="px-4 pb-20 pt-8 sm:px-8 lg:px-10">
          <section className="mx-auto max-w-7xl">
            <ClientRoutineView
              client={{
                id: PREVIEW_CLIENT_ID,
                full_name: "Mariana",
                objective:
                  "Mejorar postura, fortalecer el centro y moverme con mayor fluidez.",
                notes:
                  "Programa de nivel intermedio · tres sesiones semanales en Reformer.",
              }}
              days={clientDays}
              initialProgressEntries={[]}
              initialProgressPromptedAt="2026-12-07T17:45:00.000Z"
              progressStorageReady
              progressWeightUnitsReady
              progressReminderReady
              initialWorkoutCompletions={PILATES_COMPLETIONS}
              initialWorkoutCalendarEntries={PILATES_CALENDAR_HISTORY}
              workoutTrackingStartedOn="2026-11-01"
              workoutCalendarReady
              todayInMexico={PREVIEW_TODAY}
              isPilates
              preview
            />
          </section>
        </main>
      )}

      {view === "editor" && <PilatesRoutineEditorPreview />}
    </div>
  );
}
