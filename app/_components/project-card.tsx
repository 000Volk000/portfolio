import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Surface, SurfaceInset } from "@/components/ui/surface";
import {
  formatPeriod,
  type Milestone,
  type Project,
  type ProjectStatus,
  type Technology,
  type TechnologyId,
} from "@/domain/portfolio";

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  "self-hosted": "Autoalojado · self-hosted",
  "open-source": "Código abierto · open-source",
  production: "En producción · production",
  wip: "En desarrollo · wip",
  archived: "Archivado · archived",
};

export const PROJECT_STATUS_TONES: Record<ProjectStatus, BadgeTone> = {
  "self-hosted": "live",
  "open-source": "live",
  production: "live",
  wip: "wip",
  archived: "archived",
};

export function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5 shrink-0"
    >
      <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" />
    </svg>
  );
}

export interface ProjectCardProps {
  readonly project: Project;
  readonly technologyById: ReadonlyMap<TechnologyId, Technology>;
  readonly linkedMilestone?: Milestone;
  readonly diagramVisual?: ReactNode;
}

export function ProjectCard({
  project,
  technologyById,
  linkedMilestone,
  diagramVisual,
}: ProjectCardProps) {
  const resourceLinks = [
    project.links.repositoryUrl
      ? { label: "Repositorio", href: project.links.repositoryUrl }
      : null,
    project.links.documentationUrl
      ? { label: "Documentación", href: project.links.documentationUrl }
      : null,
    project.links.deploymentUrl
      ? { label: "Despliegue", href: project.links.deploymentUrl }
      : null,
  ].filter(
    (entry): entry is { label: string; href: string } => entry !== null,
  );

  return (
    <Surface
      as="article"
      elevation={1}
      radius={28}
      padding={20}
      className="flex flex-col justify-between gap-5"
    >
      <div className="flex flex-col gap-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge tone={PROJECT_STATUS_TONES[project.status]}>
            {PROJECT_STATUS_LABELS[project.status]}
          </Badge>
          <span className="font-mono text-xs text-muted">
            {formatPeriod(project.startDate, project.endDate)}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <h3
            className="font-sans font-bold tracking-tight text-foreground"
            style={{ fontSize: "var(--text-h3)", lineHeight: 1.25 }}
          >
            {project.title}
          </h3>
          <p
            className="text-sm text-foreground-secondary"
            style={{ lineHeight: 1.6 }}
          >
            {project.summary}
          </p>
        </div>

        {linkedMilestone ? (
          <p className="font-mono text-xs text-accent">
            Origen: {linkedMilestone.title} · {linkedMilestone.organization}
          </p>
        ) : null}

        {project.diagram && diagramVisual ? (
          <SurfaceInset className="overflow-hidden border border-border-subtle bg-surface-2">
            <figure className="flex flex-col">
              {diagramVisual}
              <figcaption className="border-t border-border-subtle bg-surface-2 px-3 py-2 font-mono text-[11px] text-muted">
                {project.diagram.caption}
              </figcaption>
            </figure>
          </SurfaceInset>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 border-t border-border-subtle pt-3.5">
        <div className="flex flex-wrap gap-1.5">
          {project.technologyIds.map((techId) => {
            const tech = technologyById.get(techId);
            return <Badge key={techId}>{tech ? tech.name : techId}</Badge>;
          })}
        </div>

        {resourceLinks.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            {resourceLinks.map((link) => (
              <Button
                key={link.label}
                variant="secondary"
                href={link.href}
                aria-label={`${link.label} de ${project.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-xs"
              >
                <span>{link.label}</span>
                <ArrowUpRightIcon />
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </Surface>
  );
}
