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

export type TechnologyId = string;
export type MilestoneId = string;
export type ActivityId = string;
export type ProjectId = string;
/** ISO 8601 calendar period bound (`YYYY`, `YYYY-MM`, or `YYYY-MM-DD`). */
export type IsoYearMonth = string;
/** Closing period bound: an ISO calendar date (`YYYY`, `YYYY-MM`, `YYYY-MM-DD`) or `"ongoing"`. */
export type PeriodEnd = IsoYearMonth | "ongoing";

/**
 * Primary professional identity, curriculum profile, and technical alias (`vukio.dev`).
 * Personal social/contact channels are intentionally omitted (ADR 0001).
 */
export interface Vukio {
  readonly fullName: string;
  readonly alias: string;
  readonly domain: string;
  readonly headline: string;
  readonly bio: string;
  readonly location: string;
  readonly cvUrl: string;
  readonly portraitSrc: string;
  readonly portraitAlt: string;
}

export interface Technology {
  readonly id: TechnologyId;
  readonly name: string;
}

export interface Milestone {
  readonly id: MilestoneId;
  readonly title: string;
  readonly organization: string;
  readonly category: MilestoneCategory;
  readonly startDate: IsoYearMonth;
  readonly endDate?: PeriodEnd;
  readonly summary: string;
  readonly featured: boolean;
}

export interface Trajectory {
  readonly milestones: readonly Milestone[];
}

export interface Activity {
  readonly id: ActivityId;
  readonly title: string;
  readonly role: string;
  readonly organization: string;
  readonly startDate: IsoYearMonth;
  readonly endDate?: PeriodEnd;
  readonly summary: string;
  readonly imageSrc?: string;
  readonly imageAlt?: string;
  readonly url?: string;
  readonly milestoneId?: MilestoneId;
  readonly technologyIds: readonly TechnologyId[];
  readonly featured: boolean;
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
  readonly id: ProjectId;
  readonly title: string;
  readonly summary: string;
  readonly status: ProjectStatus;
  readonly startDate: IsoYearMonth;
  readonly endDate?: PeriodEnd;
  readonly technologyIds: readonly TechnologyId[];
  readonly milestoneId?: MilestoneId;
  readonly links: ProjectLinks;
  readonly diagram?: ProjectDiagram;
  readonly featured: boolean;
}

export interface Portfolio {
  readonly vukio: Vukio;
  readonly technologies: readonly Technology[];
  readonly trajectory: Trajectory;
  readonly activities: readonly Activity[];
  readonly projects: readonly Project[];
}

export type PortfolioValidationResult =
  | { readonly ok: true; readonly portfolio: Portfolio }
  | { readonly ok: false; readonly errors: readonly string[] };

function deepFreeze<T extends object>(value: T): T {
  for (const nested of Object.values(value)) {
    if (
      typeof nested === "object" &&
      nested !== null &&
      !Object.isFrozen(nested)
    ) {
      deepFreeze(nested);
    }
  }
  return Object.freeze(value);
}

function isLinktreeHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    host === "linktree.vukio.dev" ||
    host.endsWith(".linktree.vukio.dev") ||
    host === "linktr.ee" ||
    host.endsWith(".linktr.ee")
  );
}

function validateDirectHttpUrl(
  ownerLabel: string,
  linkLabel: string,
  rawUrl: string | undefined,
  errors: string[],
): void {
  if (rawUrl === undefined) return;

  const trimmed = rawUrl.trim();
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    errors.push(
      `${ownerLabel} ${linkLabel} "${rawUrl}" must be a valid absolute URL.`,
    );
    return;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    errors.push(
      `${ownerLabel} ${linkLabel} "${rawUrl}" must use http or https.`,
    );
    return;
  }

  if (isLinktreeHost(parsed.hostname)) {
    errors.push(
      `${ownerLabel} ${linkLabel} "${rawUrl}" must point directly to the target resource, not linktree.vukio.dev (ADR 0001).`,
    );
  }
}

function validateAssetOrDirectUrl(
  ownerLabel: string,
  fieldLabel: string,
  rawUrl: string,
  errors: string[],
): void {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    errors.push(`${ownerLabel} requires a non-empty ${fieldLabel}.`);
    return;
  }

  if (trimmed.startsWith("/")) {
    if (trimmed.startsWith("//") || /\s/.test(trimmed)) {
      errors.push(
        `${ownerLabel} ${fieldLabel} "${rawUrl}" must be a valid root-relative "/" path without whitespace.`,
      );
    }
    return;
  }

  validateDirectHttpUrl(ownerLabel, fieldLabel, trimmed, errors);
}

export function createPortfolio(input: Portfolio): PortfolioValidationResult {
  const errors: string[] = [];

  for (const field of [
    "fullName",
    "alias",
    "domain",
    "headline",
    "bio",
    "location",
    "portraitAlt",
  ] as const) {
    if (!input.vukio[field].trim()) {
      errors.push(`Vukio identity requires a non-empty ${field}.`);
    }
  }
  validateAssetOrDirectUrl("Vukio", "cvUrl", input.vukio.cvUrl, errors);
  validateAssetOrDirectUrl(
    "Vukio",
    "portraitSrc",
    input.vukio.portraitSrc,
    errors,
  );

  const technologyIds = new Set<TechnologyId>();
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

  const milestoneIds = new Set<MilestoneId>();
  for (const milestone of input.trajectory.milestones) {
    if (!milestone.id.trim() || !milestone.title.trim()) {
      errors.push("Every Milestone requires a non-empty id and title.");
      continue;
    }
    if (!milestone.organization.trim()) {
      errors.push(
        `Milestone "${milestone.id}" requires a non-empty organization.`,
      );
    }
    if (!milestone.summary.trim()) {
      errors.push(`Milestone "${milestone.id}" requires a non-empty summary.`);
    }
    if (!MILESTONE_CATEGORIES.includes(milestone.category)) {
      errors.push(
        `Milestone "${milestone.id}" has invalid category "${milestone.category}".`,
      );
    }
    if (milestoneIds.has(milestone.id)) {
      errors.push(`Duplicate Milestone id "${milestone.id}".`);
    }
    milestoneIds.add(milestone.id);
  }

  const activityIds = new Set<ActivityId>();
  for (const activity of input.activities) {
    if (!activity.id.trim() || !activity.title.trim()) {
      errors.push("Every Activity requires a non-empty id and title.");
    }
    if (!activity.role.trim()) {
      errors.push(`Activity "${activity.id}" requires a non-empty role.`);
    }
    if (!activity.organization.trim()) {
      errors.push(
        `Activity "${activity.id}" requires a non-empty organization.`,
      );
    }
    if (!activity.summary.trim()) {
      errors.push(`Activity "${activity.id}" requires a non-empty summary.`);
    }
    if (typeof activity.featured !== "boolean") {
      errors.push(`Activity "${activity.id}" requires a boolean featured flag.`);
    }
    if (activity.id.trim()) {
      if (activityIds.has(activity.id)) {
        errors.push(`Duplicate Activity id "${activity.id}".`);
      }
      activityIds.add(activity.id);
    }

    if (activity.imageSrc !== undefined) {
      validateAssetOrDirectUrl(
        `Activity "${activity.id}"`,
        "imageSrc",
        activity.imageSrc,
        errors,
      );
      if (activity.imageAlt === undefined || !activity.imageAlt.trim()) {
        errors.push(
          `Activity "${activity.id}" requires a non-empty imageAlt when imageSrc is provided.`,
        );
      }
    } else if (activity.imageAlt !== undefined) {
      errors.push(
        `Activity "${activity.id}" cannot define imageAlt without imageSrc.`,
      );
    }

    validateDirectHttpUrl(
      `Activity "${activity.id}"`,
      "url",
      activity.url,
      errors,
    );

    if (
      activity.milestoneId !== undefined &&
      !milestoneIds.has(activity.milestoneId)
    ) {
      errors.push(
        `Activity "${activity.id}" references unknown Milestone "${activity.milestoneId}".`,
      );
    }

    for (const techId of activity.technologyIds) {
      if (!technologyIds.has(techId)) {
        errors.push(
          `Activity "${activity.id}" references unknown Technology "${techId}".`,
        );
      }
    }
  }

  const projectIds = new Set<ProjectId>();
  for (const project of input.projects) {
    if (!project.id.trim() || !project.title.trim()) {
      errors.push("Every Project requires a non-empty id and title.");
    }
    if (!project.summary.trim()) {
      errors.push(`Project "${project.id}" requires a non-empty summary.`);
    }
    if (!PROJECT_STATUSES.includes(project.status)) {
      errors.push(
        `Project "${project.id}" has invalid status "${project.status}".`,
      );
    }
    if (
      project.diagram !== undefined &&
      (!project.diagram.alt.trim() || !project.diagram.caption.trim())
    ) {
      errors.push(
        `Project "${project.id}" diagram requires non-empty alt and caption.`,
      );
    }
    if (projectIds.has(project.id)) {
      errors.push(`Duplicate Project id "${project.id}".`);
    }
    projectIds.add(project.id);

    if (project.technologyIds.length === 0) {
      errors.push(
        `Project "${project.id}" must reference at least one Technology.`,
      );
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

    validateDirectHttpUrl(
      `Project "${project.id}"`,
      "repositoryUrl",
      project.links.repositoryUrl,
      errors,
    );
    validateDirectHttpUrl(
      `Project "${project.id}"`,
      "documentationUrl",
      project.links.documentationUrl,
      errors,
    );
    validateDirectHttpUrl(
      `Project "${project.id}"`,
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
    portfolio: deepFreeze(structuredClone(input)),
  };
}
