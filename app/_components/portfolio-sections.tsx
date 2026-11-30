"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import type { Portfolio } from "@/domain/portfolio";
import { ActivityCard } from "./activity-card";
import { MilestoneCard } from "./milestone-card";
import { ProjectCard } from "./project-card";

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
  const [projectsExpanded, setProjectsExpanded] = useState(false);
  const [activitiesExpanded, setActivitiesExpanded] = useState(false);
  const [trajectoryExpanded, setTrajectoryExpanded] = useState(false);

  const { technologies, projects, activities, trajectory } = portfolio;
  const technologyById = new Map(technologies.map((tech) => [tech.id, tech]));
  const milestoneById = new Map(
    trajectory.milestones.map((milestone) => [milestone.id, milestone]),
  );

  const hasArchivedProjects = projects.some((project) => !project.featured);
  const visibleProjects = projectsExpanded
    ? projects
    : projects.filter((project) => project.featured);

  const hasArchivedActivities = activities.some(
    (activity) => !activity.featured,
  );
  const visibleActivities = activitiesExpanded
    ? activities
    : activities.filter((activity) => activity.featured);

  const hasArchivedMilestones = trajectory.milestones.some(
    (milestone) => !milestone.featured,
  );
  const visibleMilestones = trajectoryExpanded
    ? trajectory.milestones
    : trajectory.milestones.filter((milestone) => milestone.featured);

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

        <div id="proyectos-list" className="grid gap-5 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              technologyById={technologyById}
              linkedMilestone={
                project.milestoneId
                  ? milestoneById.get(project.milestoneId)
                  : undefined
              }
            />
          ))}
        </div>

        {hasArchivedProjects ? (
          <DisclosureToggle
            total={projects.length}
            expanded={projectsExpanded}
            controlsId="proyectos-list"
            headingId="proyectos-heading"
            onToggle={() => setProjectsExpanded((prev) => !prev)}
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

        <div id="actividades-list" className="flex flex-col gap-5">
          {visibleActivities.map((activity, visibleIndex) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              index={visibleIndex}
              technologyById={technologyById}
              linkedMilestone={
                activity.milestoneId
                  ? milestoneById.get(activity.milestoneId)
                  : undefined
              }
            />
          ))}
        </div>

        {hasArchivedActivities ? (
          <DisclosureToggle
            total={activities.length}
            expanded={activitiesExpanded}
            controlsId="actividades-list"
            headingId="actividades-heading"
            onToggle={() => setActivitiesExpanded((prev) => !prev)}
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

        <div id="trayectoria-list" className="flex flex-col gap-4">
          {visibleMilestones.map((milestone) => (
            <MilestoneCard key={milestone.id} milestone={milestone} />
          ))}
        </div>

        {hasArchivedMilestones ? (
          <DisclosureToggle
            total={trajectory.milestones.length}
            expanded={trajectoryExpanded}
            controlsId="trayectoria-list"
            headingId="trayectoria-heading"
            onToggle={() => setTrajectoryExpanded((prev) => !prev)}
          />
        ) : null}
      </section>
    </>
  );
}
