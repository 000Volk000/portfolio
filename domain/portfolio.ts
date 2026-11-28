export const PROJECT_STATUSES = [
  "self-hosted",
  "open-source",
  "production",
  "wip",
  "archived",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const MILESTONE_CATEGORIES = [
  "academic",
  "community",
  "experience",
] as const;

export type MilestoneCategory = (typeof MILESTONE_CATEGORIES)[number];

/**
 * Primary professional identity and technical alias (`vukio.dev`).
 * Personal social/contact channels are intentionally omitted (ADR 0001).
 */
export interface Vukio {
  readonly fullName: string;
  readonly alias: string;
  readonly domain: string;
  readonly headline: string;
}

export interface Technology {
  readonly id: string;
  readonly name: string;
}

export interface Milestone {
  readonly id: string;
  readonly title: string;
  readonly organization: string;
  readonly category: MilestoneCategory;
  readonly startDate: string;
  readonly endDate?: string;
  readonly summary: string;
}

export interface Trajectory {
  readonly milestones: readonly Milestone[];
}

export interface ProjectLinks {
  readonly repositoryUrl?: string;
  readonly documentationUrl?: string;
  readonly deploymentUrl?: string;
}

export interface ProjectDiagram {
  readonly alt: string;
  readonly caption: string;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly status: ProjectStatus;
  readonly period: string;
  readonly technologyIds: readonly string[];
  readonly milestoneId?: string;
  readonly links: ProjectLinks;
  readonly diagram?: ProjectDiagram;
}

export interface Portfolio {
  readonly vukio: Vukio;
  readonly technologies: readonly Technology[];
  readonly trajectory: Trajectory;
  readonly projects: readonly Project[];
}

export type PortfolioInput = Portfolio;

export type PortfolioValidationResult =
  | { readonly ok: true; readonly portfolio: Portfolio }
  | { readonly ok: false; readonly errors: readonly string[] };

function deepFreeze<T extends object>(value: T): T {
  for (const nested of Object.values(value)) {
    if (typeof nested === "object" && nested !== null && !Object.isFrozen(nested)) {
      deepFreeze(nested);
    }
  }
  return Object.freeze(value);
}

function clonePortfolio(input: PortfolioInput): Portfolio {
  return {
    vukio: {
      fullName: input.vukio.fullName,
      alias: input.vukio.alias,
      domain: input.vukio.domain,
      headline: input.vukio.headline,
    },
    technologies: input.technologies.map((tech) => ({
      id: tech.id,
      name: tech.name,
    })),
    trajectory: {
      milestones: input.trajectory.milestones.map((milestone) => ({
        id: milestone.id,
        title: milestone.title,
        organization: milestone.organization,
        category: milestone.category,
        startDate: milestone.startDate,
        ...(milestone.endDate !== undefined ? { endDate: milestone.endDate } : {}),
        summary: milestone.summary,
      })),
    },
    projects: input.projects.map((project) => ({
      id: project.id,
      title: project.title,
      summary: project.summary,
      status: project.status,
      period: project.period,
      technologyIds: [...project.technologyIds],
      ...(project.milestoneId !== undefined
        ? { milestoneId: project.milestoneId }
        : {}),
      links: {
        ...(project.links.repositoryUrl !== undefined
          ? { repositoryUrl: project.links.repositoryUrl }
          : {}),
        ...(project.links.documentationUrl !== undefined
          ? { documentationUrl: project.links.documentationUrl }
          : {}),
        ...(project.links.deploymentUrl !== undefined
          ? { deploymentUrl: project.links.deploymentUrl }
          : {}),
      },
      ...(project.diagram !== undefined
        ? {
            diagram: {
              alt: project.diagram.alt,
              caption: project.diagram.caption,
            },
          }
        : {}),
    })),
  };
}

function validateDirectProjectUrl(
  projectId: string,
  linkLabel: string,
  rawUrl: string | undefined,
  errors: string[],
): void {
  if (rawUrl === undefined) return;

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    errors.push(
      `Project "${projectId}" ${linkLabel} "${rawUrl}" must be a valid absolute URL.`,
    );
    return;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    errors.push(
      `Project "${projectId}" ${linkLabel} "${rawUrl}" must use http or https.`,
    );
    return;
  }

  const host = parsed.hostname.toLowerCase();
  if (host === "linktree.vukio.dev" || host === "linktr.ee") {
    errors.push(
      `Project "${projectId}" ${linkLabel} "${rawUrl}" must point directly to the target resource, not linktree.vukio.dev (ADR 0001).`,
    );
  }
}

export function createPortfolio(
  input: PortfolioInput,
): PortfolioValidationResult {
  const errors: string[] = [];

  if (!input.vukio.fullName.trim() || !input.vukio.alias.trim() || !input.vukio.domain.trim()) {
    errors.push("Vukio identity requires non-empty fullName, alias, and domain.");
  }

  const technologyIds = new Set<string>();
  for (const tech of input.technologies) {
    if (!tech.id.trim() || !tech.name.trim()) {
      errors.push("Every Technology requires a non-empty id and name.");
      continue;
    }
    if (technologyIds.has(tech.id)) {
      errors.push(`Duplicate Technology id "${tech.id}".`);
    }
    technologyIds.add(tech.id);
  }

  const milestoneIds = new Set<string>();
  for (const milestone of input.trajectory.milestones) {
    if (!milestone.id.trim() || !milestone.title.trim()) {
      errors.push("Every Milestone requires a non-empty id and title.");
      continue;
    }
    if (!MILESTONE_CATEGORIES.includes(milestone.category)) {
      errors.push(`Milestone "${milestone.id}" has invalid category "${milestone.category}".`);
    }
    if (milestoneIds.has(milestone.id)) {
      errors.push(`Duplicate Milestone id "${milestone.id}".`);
    }
    milestoneIds.add(milestone.id);
  }

  const projectIds = new Set<string>();
  for (const project of input.projects) {
    if (!project.id.trim() || !project.title.trim()) {
      errors.push("Every Project requires a non-empty id and title.");
    }
    if (!PROJECT_STATUSES.includes(project.status)) {
      errors.push(`Project "${project.id}" has invalid status "${project.status}".`);
    }
    if (projectIds.has(project.id)) {
      errors.push(`Duplicate Project id "${project.id}".`);
    }
    projectIds.add(project.id);

    if (project.technologyIds.length === 0) {
      errors.push(`Project "${project.id}" must reference at least one Technology.`);
    }
    for (const techId of project.technologyIds) {
      if (!technologyIds.has(techId)) {
        errors.push(
          `Project "${project.id}" references unknown Technology "${techId}".`,
        );
      }
    }

    if (
      project.milestoneId !== undefined &&
      !milestoneIds.has(project.milestoneId)
    ) {
      errors.push(
        `Project "${project.id}" references unknown Milestone "${project.milestoneId}".`,
      );
    }

    validateDirectProjectUrl(
      project.id,
      "repositoryUrl",
      project.links.repositoryUrl,
      errors,
    );
    validateDirectProjectUrl(
      project.id,
      "documentationUrl",
      project.links.documentationUrl,
      errors,
    );
    validateDirectProjectUrl(
      project.id,
      "deploymentUrl",
      project.links.deploymentUrl,
      errors,
    );
  }

  if (errors.length > 0) {
    return { ok: false, errors: Object.freeze(errors) };
  }

  return {
    ok: true,
    portfolio: deepFreeze(clonePortfolio(input)),
  };
}
