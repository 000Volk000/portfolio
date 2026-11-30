"use client";

import {
  useCallback,
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import type { Portfolio } from "@/domain/portfolio";
import { ActivityCard } from "./activity-card";
import { MilestoneCard } from "./milestone-card";
import { ProjectCard } from "./project-card";

const EXIT_DURATION_MS = 700;

type Phase = "collapsed" | "expanded" | "collapsing";

function useDisclosure() {
  const [phase, setPhase] = useState<Phase>("collapsed");

  useEffect(() => {
    if (phase !== "collapsing") return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timer = setTimeout(
      () => setPhase("collapsed"),
      reduceMotion ? 0 : EXIT_DURATION_MS,
    );
    // Si se vuelve a abrir a mitad de la salida, se cancela el desmontaje
    return () => clearTimeout(timer);
  }, [phase]);

  const toggle = useCallback(() => {
    setPhase((current) => (current === "expanded" ? "collapsing" : "expanded"));
  }, []);

  return {
    phase,
    expanded: phase === "expanded",
    showAll: phase !== "collapsed",
    toggle,
  };
}

function Reveal({
  phase,
  order,
  children,
}: {
  readonly phase: "in" | "out" | null;
  readonly order: number;
  readonly children: ReactNode;
}) {
  const spaceClass =
    phase === "in"
      ? "reveal-space reveal-space-in"
      : phase === "out"
        ? "reveal-space reveal-space-out pointer-events-none"
        : "";

  const fadeClass =
    phase === "in" ? "reveal-in" : phase === "out" ? "reveal-out" : "";

  return (
    <div className={spaceClass}>
      <div
        className={`h-full min-h-0 [&>*]:h-full ${fadeClass}`}
        style={
          phase === "in"
            ? ({
                "--reveal-delay": `${Math.min(order, 6) * 70}ms`,
              } as CSSProperties)
            : undefined
        }
      >
        {children}
      </div>
    </div>
  );
}

function DisclosureToggle({
  total,
  expanded,
  controlsId,
  headingId,
  onToggle,
}: {
  readonly total: number;
  readonly expanded: boolean;
  readonly controlsId: string;
  readonly headingId: string;
  readonly onToggle: () => void;
}) {
  return (
    <div className="flex justify-start pt-1">
      <Button
        type="button"
        variant="secondary"
        aria-expanded={expanded}
        aria-controls={controlsId}
        aria-describedby={headingId}
        onClick={onToggle}
      >
        <span>{expanded ? "Mostrar destacados" : `Ver todo (${total})`}</span>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          stroke="currentColor"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`size-3.5 shrink-0 transition-transform duration-300 ease-brand motion-reduce:transition-none ${
            expanded ? "rotate-180" : ""
          }`}
        >
          <path d="M4 6.25L8 10.25L12 6.25" />
        </svg>
      </Button>
    </div>
  );
}

export function PortfolioSections({
  portfolio,
}: {
  readonly portfolio: Portfolio;
}) {
  const projectsDisclosure = useDisclosure();
  const activitiesDisclosure = useDisclosure();
  const trajectoryDisclosure = useDisclosure();

  const { technologies, projects, activities, trajectory } = portfolio;
  const technologyById = new Map(technologies.map((tech) => [tech.id, tech]));
  const milestoneById = new Map(
    trajectory.milestones.map((milestone) => [milestone.id, milestone]),
  );

  const archivedProjects = projects.filter((project) => !project.featured);
  const visibleProjects = projectsDisclosure.showAll
    ? projects
    : projects.filter((project) => project.featured);

  const archivedActivities = activities.filter(
    (activity) => !activity.featured,
  );
  const visibleActivities = activitiesDisclosure.showAll
    ? activities
    : activities.filter((activity) => activity.featured);

  const archivedMilestones = trajectory.milestones.filter(
    (milestone) => !milestone.featured,
  );
  const visibleMilestones = trajectoryDisclosure.showAll
    ? trajectory.milestones
    : trajectory.milestones.filter((milestone) => milestone.featured);

  const phaseFor = (
    featured: boolean,
    disclosure: ReturnType<typeof useDisclosure>,
  ) => {
    if (featured) return null;
    return disclosure.phase === "collapsing" ? "out" : "in";
  };

  return (
    <>
      <section
        id="proyectos"
        aria-labelledby="proyectos-heading"
        className="flex scroll-mt-36 flex-col gap-8 sm:scroll-mt-28"
      >
        <SectionHeader
          eyebrow="01 · Proyectos"
          title="Proyectos e infraestructura"
          headingId="proyectos-heading"
          description="Aplicaciones multiplataforma e interfaces de terminal en Rust junto a laboratorios autoalojados sobre Kubernetes y Linux, con acceso directo a su código fuente y documentación."
        />

        <div
          id="proyectos-list"
          className="grid gap-5 [--reveal-gap:1.25rem] md:grid-cols-2"
        >
          {visibleProjects.map((project) => (
            <Reveal
              key={project.id}
              phase={phaseFor(project.featured, projectsDisclosure)}
              order={archivedProjects.indexOf(project)}
            >
              <ProjectCard
                project={project}
                technologyById={technologyById}
                linkedMilestone={
                  project.milestoneId
                    ? milestoneById.get(project.milestoneId)
                    : undefined
                }
              />
            </Reveal>
          ))}
        </div>

        {archivedProjects.length > 0 ? (
          <DisclosureToggle
            total={projects.length}
            expanded={projectsDisclosure.expanded}
            controlsId="proyectos-list"
            headingId="proyectos-heading"
            onToggle={projectsDisclosure.toggle}
          />
        ) : null}
      </section>

      <section
        id="actividades"
        aria-labelledby="actividades-heading"
        className="flex scroll-mt-36 flex-col gap-8 sm:scroll-mt-28"
      >
        <SectionHeader
          eyebrow="02 · Actividades"
          title="Actividades, talleres y eventos"
          headingId="actividades-heading"
          description="Congresos tecnológicos, talleres universitarios e iniciativas de software libre documentados en orden cronológico inverso."
        />

        <div
          id="actividades-list"
          className="flex flex-col gap-5 [--reveal-gap:1.25rem]"
        >
          {visibleActivities.map((activity, visibleIndex) => (
            <Reveal
              key={activity.id}
              phase={phaseFor(activity.featured, activitiesDisclosure)}
              order={archivedActivities.indexOf(activity)}
            >
              <ActivityCard
                activity={activity}
                index={visibleIndex}
                technologyById={technologyById}
                linkedMilestone={
                  activity.milestoneId
                    ? milestoneById.get(activity.milestoneId)
                    : undefined
                }
              />
            </Reveal>
          ))}
        </div>

        {archivedActivities.length > 0 ? (
          <DisclosureToggle
            total={activities.length}
            expanded={activitiesDisclosure.expanded}
            controlsId="actividades-list"
            headingId="actividades-heading"
            onToggle={activitiesDisclosure.toggle}
          />
        ) : null}
      </section>

      <section
        id="trayectoria"
        aria-labelledby="trayectoria-heading"
        className="flex scroll-mt-36 flex-col gap-8 sm:scroll-mt-28"
      >
        <SectionHeader
          eyebrow="03 · Trayectoria"
          title="Trayectoria académica y comunitaria"
          headingId="trayectoria-heading"
          description="Etapas sostenidas de formación universitaria, comunidad y experiencia vinculadas a cada proyecto y actividad."
        />

        <div
          id="trayectoria-list"
          className="flex flex-col gap-4 [--reveal-gap:1rem]"
        >
          {visibleMilestones.map((milestone) => (
            <Reveal
              key={milestone.id}
              phase={phaseFor(milestone.featured, trajectoryDisclosure)}
              order={archivedMilestones.indexOf(milestone)}
            >
              <MilestoneCard milestone={milestone} />
            </Reveal>
          ))}
        </div>

        {archivedMilestones.length > 0 ? (
          <DisclosureToggle
            total={trajectory.milestones.length}
            expanded={trajectoryDisclosure.expanded}
            controlsId="trayectoria-list"
            headingId="trayectoria-heading"
            onToggle={trajectoryDisclosure.toggle}
          />
        ) : null}
      </section>
    </>
  );
}
