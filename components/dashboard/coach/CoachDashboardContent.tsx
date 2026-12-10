import Link from "next/link";
import LogoutButton from "@/components/auth/LogoutButton";

type CoachDashboardContentProps = {
  name: string;
  clientsCount: number;
  templatesCount: number;
  exercisesCount: number;
  isHeadCoach?: boolean;
  setupRequired?: boolean;
  isPilates?: boolean;
  preview?: boolean;
};

export default function CoachDashboardContent({
  name,
  clientsCount,
  templatesCount,
  exercisesCount,
  isHeadCoach,
  setupRequired,
  isPilates,
  preview,
}: CoachDashboardContentProps) {
  const sections = [
    {
      title: "Clientes",
      href: "/dashboard/coach/clientes",
      previewHref: "/vista-previa/pilates?vista=cliente",
      description: `${clientsCount} clientes registrados. Crea clientes, conecta su login y asigna entrenamientos.`,
    },
    {
      title: "Rutinas predeterminadas",
      href: "/dashboard/coach/rutinas-predeterminadas",
      previewHref: "/vista-previa/pilates?vista=editor",
      description: isPilates
        ? `${templatesCount} plantillas creadas. Prepara sesiones de Mat o Reformer con series, repeticiones y duración.`
        : `${templatesCount} plantillas creadas. Guarda rutinas base para pierna, push, pull, glúteo o full body.`,
    },
    {
      title: "Ejercicios",
      href: "/dashboard/coach/ejercicios",
      previewHref: "/vista-previa/pilates?vista=editor",
      description: isPilates
        ? `${exercisesCount} ejercicios disponibles. Crea y personaliza los movimientos que uses en tus sesiones.`
        : `${exercisesCount} ejercicios disponibles. Crea, personaliza, archiva y abre videos demostrativos.`,
    },
  ];

  if (isHeadCoach) {
    sections.push({
      title: "Equipo Peak",
      href: "/dashboard/coach/equipo",
      previewHref: "",
      description: "Revisa entrenadores, clientes, rutinas y adherencia desde un resumen privado.",
    });
  }

  sections.push({
    title: "Configuración",
    href: "/dashboard/coach/configuracion",
    previewHref: "",
    description: "Cambia tu contraseña y mantén seguro el acceso a tu cuenta de entrenador.",
  });

  const cardClassName = "rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-7 backdrop-blur-xl";

  return (
    <main className="min-h-screen bg-[var(--bg)] px-5 pb-20 pt-12 text-[var(--text)] sm:px-8 lg:px-10">
      <section className="mx-auto max-w-7xl">
        <header className={isPilates ? "rounded-[34px] border border-[var(--border)] bg-linear-to-br from-[var(--surface)] to-[var(--pilates-highlight)] px-6 py-8 sm:px-9 sm:py-10" : undefined}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className={`font-black uppercase ${isPilates ? "text-sm tracking-[0.2em] text-[var(--pilates-accent)]" : "text-xs tracking-[0.3em] text-[var(--muted)]"}`}>
                {isPilates ? "Panel de Pilates" : "Dashboard Coach"}
              </p>
              <h1 className={`mt-5 font-black tracking-tight sm:text-6xl ${isPilates ? "text-4xl leading-tight" : "text-5xl leading-[0.9]"}`}>
                Hola, {name}.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                {isPilates
                  ? "Organiza tus sesiones de Mat y Reformer y acompaña el progreso de tus clientes."
                  : "Administra clientes, rutinas predeterminadas y ejercicios desde un solo lugar."}
              </p>
            </div>
            {!preview && <LogoutButton />}
          </div>
        </header>

        {setupRequired && (
          <div className="mt-8 rounded-[24px] border border-amber-500/30 bg-amber-500/10 px-5 py-4 text-sm font-bold leading-6 text-amber-700 dark:text-amber-300">
            El panel sigue disponible en modo compatible. Ejecuta la migración
            multi-entrenador en Supabase para activar el aislamiento, la
            biblioteca personalizada y la supervisión completa.
          </div>
        )}

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {sections.map((section, index) => {
            const href = preview ? section.previewHref : section.href;
            const content = (
              <>
                {!isPilates && (
                  <p className="mb-5 text-xs font-black uppercase tracking-[0.28em] text-[var(--muted)]">
                    {String(index + 1).padStart(2, "0")}{section.title === "Equipo Peak" && " · Head Coach"}
                  </p>
                )}
                <h2 className={`font-black ${isPilates ? "text-2xl sm:text-3xl" : "text-3xl"}`}>{section.title}</h2>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{section.description}</p>
              </>
            );

            return href ? (
              <Link key={section.href} href={href} className={`${cardClassName} transition hover:bg-[var(--surface-strong)] active:scale-[0.99]`}>
                {content}
              </Link>
            ) : (
              <div key={section.href} className={cardClassName}>{content}</div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
