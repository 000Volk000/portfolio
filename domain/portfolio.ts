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
  readonly technologyIds?: readonly TechnologyId[];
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

export interface PortfolioCsvInput {
  readonly profile: string;
  readonly technologies: string;
  readonly projects: string;
  readonly activities: string;
  readonly milestones: string;
}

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

const ISO_PERIOD_PATTERN =
  /^(\d{4})(?:-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?)?$/;

function daysInMonth(year: number, month: number): number {
  if (month === 2) {
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return isLeap ? 29 : 28;
  }
  return month === 4 || month === 6 || month === 9 || month === 11 ? 30 : 31;
}

function parseDateBound(
  raw: IsoYearMonth,
  bound: "start" | "end",
): number | null {
  const match = ISO_PERIOD_PATTERN.exec(raw.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = match[2] ? Number(match[2]) : bound === "start" ? 1 : 12;
  const maxDay = daysInMonth(year, month);
  const day = match[3] ? Number(match[3]) : bound === "start" ? 1 : maxDay;
  if (day > maxDay) return null;

  return year * 10000 + month * 100 + day;
}

interface ParsedPeriod {
  readonly id: string;
  readonly isOngoing: boolean;
  readonly startBound: number;
  readonly effectiveEndBound: number;
}

function compareReverseChronology(a: ParsedPeriod, b: ParsedPeriod): number {
  if (a.isOngoing && !b.isOngoing) return -1;
  if (!a.isOngoing && b.isOngoing) return 1;
  if (a.isOngoing && b.isOngoing) return b.startBound - a.startBound;

  const endDiff = b.effectiveEndBound - a.effectiveEndBound;
  return endDiff !== 0 ? endDiff : b.startBound - a.startBound;
}

function validatePeriodAndOrder(
  collectionLabel: string,
  entityLabel: string,
  id: string,
  startDate: IsoYearMonth,
  endDate: PeriodEnd | undefined,
  previous: ParsedPeriod | null,
  errors: string[],
): ParsedPeriod | null {
  const startBound = parseDateBound(startDate, "start");
  if (startBound === null) {
    errors.push(
      `${entityLabel} "${id}" requires a valid ISO startDate (YYYY, YYYY-MM, or YYYY-MM-DD).`,
    );
  }

  let isOngoing = false;
  let effectiveEndBound = 0;
  let endValid = false;

  if (endDate === undefined) {
    effectiveEndBound =
      startBound !== null ? (parseDateBound(startDate, "end") ?? 0) : 0;
    endValid = true;
  } else if (endDate === "ongoing") {
    isOngoing = true;
    effectiveEndBound = Number.POSITIVE_INFINITY;
    endValid = true;
  } else {
    const endBound = parseDateBound(endDate, "end");
    if (endBound === null) {
      errors.push(
        `${entityLabel} "${id}" endDate must be "ongoing" or a valid ISO date (YYYY, YYYY-MM, or YYYY-MM-DD).`,
      );
    } else if (startBound !== null && endBound < startBound) {
      errors.push(
        `${entityLabel} "${id}" has incoherent period: endDate "${endDate}" precedes startDate "${startDate}".`,
      );
    } else {
      effectiveEndBound = endBound;
      endValid = true;
    }
  }

  if (startBound === null || !endValid) {
    return previous;
  }

  const current: ParsedPeriod = {
    id,
    isOngoing,
    startBound,
    effectiveEndBound,
  };

  if (previous !== null && compareReverseChronology(previous, current) > 0) {
    errors.push(
      `${collectionLabel} must be ordered in reverse-chronological order ("ongoing" first by startDate descending, then by endDate ?? startDate descending): "${current.id}" cannot follow "${previous.id}".`,
    );
    return previous;
  }

  return current;
}

export function formatPeriod(
  startDate: IsoYearMonth,
  endDate?: PeriodEnd,
): string {
  const start = startDate.trim();
  if (endDate === undefined) return start;
  if (endDate === "ongoing") return `${start} — presente`;
  return `${start} — ${endDate.trim()}`;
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
  let previousMilestonePeriod: ParsedPeriod | null = null;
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
    if (typeof milestone.featured !== "boolean") {
      errors.push(
        `Milestone "${milestone.id}" requires a boolean featured flag.`,
      );
    }
    previousMilestonePeriod = validatePeriodAndOrder(
      "Trajectory Milestones",
      "Milestone",
      milestone.id,
      milestone.startDate,
      milestone.endDate,
      previousMilestonePeriod,
      errors,
    );
    if (milestoneIds.has(milestone.id)) {
      errors.push(`Duplicate Milestone id "${milestone.id}".`);
    }
    milestoneIds.add(milestone.id);
  }

  const activityIds = new Set<ActivityId>();
  let previousActivityPeriod: ParsedPeriod | null = null;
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
      previousActivityPeriod = validatePeriodAndOrder(
        "Portfolio Activities",
        "Activity",
        activity.id,
        activity.startDate,
        activity.endDate,
        previousActivityPeriod,
        errors,
      );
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

    for (const techId of activity.technologyIds ?? []) {
      if (!technologyIds.has(techId)) {
        errors.push(
          `Activity "${activity.id}" references unknown Technology "${techId}".`,
        );
      }
    }
  }

  const projectIds = new Set<ProjectId>();
  let previousProjectPeriod: ParsedPeriod | null = null;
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
    if (typeof project.featured !== "boolean") {
      errors.push(
        `Project "${project.id}" requires a boolean featured flag.`,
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
    if (project.id.trim()) {
      if (projectIds.has(project.id)) {
        errors.push(`Duplicate Project id "${project.id}".`);
      }
      projectIds.add(project.id);
      previousProjectPeriod = validatePeriodAndOrder(
        "Portfolio Projects",
        "Project",
        project.id,
        project.startDate,
        project.endDate,
        previousProjectPeriod,
        errors,
      );
    }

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

const PROFILE_CSV_COLUMNS = [
  "fullName",
  "alias",
  "domain",
  "headline",
  "bio",
  "location",
  "cvUrl",
  "portraitSrc",
  "portraitAlt",
] as const;

const TECHNOLOGIES_CSV_COLUMNS = ["id", "name"] as const;

const PROJECTS_CSV_COLUMNS = [
  "id",
  "title",
  "summary",
  "status",
  "startDate",
  "endDate",
  "technologyIds",
  "milestoneId",
  "repositoryUrl",
  "documentationUrl",
  "deploymentUrl",
  "featured",
] as const;

const ACTIVITIES_CSV_COLUMNS = [
  "id",
  "title",
  "role",
  "organization",
  "startDate",
  "endDate",
  "summary",
  "imageSrc",
  "imageAlt",
  "url",
  "milestoneId",
  "technologyIds",
  "featured",
] as const;

const MILESTONES_CSV_COLUMNS = [
  "id",
  "title",
  "organization",
  "category",
  "startDate",
  "endDate",
  "summary",
  "featured",
] as const;

interface RawCsvRow {
  readonly cells: readonly string[];
  readonly hadQuotes: boolean;
}

function parseCsvRecords(
  source: string,
  tableName: string,
  errors: string[],
): string[][] | null {
  const text = source.startsWith("\uFEFF") ? source.slice(1) : source;
  if (text.trim().length === 0) {
    errors.push(`${tableName} CSV is empty (missing header row).`);
    return null;
  }

  const rows: RawCsvRow[] = [];
  let currentCells: string[] = [];
  let field = "";
  let atFieldStart = true;
  let inQuotes = false;
  let justClosedQuote = false;
  let rowHadQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]!;

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
          justClosedQuote = true;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (justClosedQuote) {
      if (ch === ",") {
        currentCells.push(field);
        field = "";
        atFieldStart = true;
        justClosedQuote = false;
        continue;
      }
      if (ch === "\r" || ch === "\n") {
        if (ch === "\r" && text[i + 1] === "\n") {
          i += 1;
        }
        currentCells.push(field);
        rows.push({ cells: currentCells, hadQuotes: rowHadQuotes });
        currentCells = [];
        field = "";
        atFieldStart = true;
        justClosedQuote = false;
        rowHadQuotes = false;
        continue;
      }
      errors.push(
        `${tableName} CSV has unexpected characters after closing quote.`,
      );
      return null;
    }

    if (atFieldStart && ch === '"') {
      inQuotes = true;
      atFieldStart = false;
      rowHadQuotes = true;
      continue;
    }

    if (ch === '"') {
      errors.push(
        `${tableName} CSV has an unexpected quote inside an unquoted field.`,
      );
      return null;
    }

    if (ch === ",") {
      currentCells.push(field);
      field = "";
      atFieldStart = true;
      continue;
    }

    if (ch === "\r" || ch === "\n") {
      if (ch === "\r" && text[i + 1] === "\n") {
        i += 1;
      }
      currentCells.push(field);
      rows.push({ cells: currentCells, hadQuotes: rowHadQuotes });
      currentCells = [];
      field = "";
      atFieldStart = true;
      rowHadQuotes = false;
      continue;
    }

    field += ch;
    atFieldStart = false;
  }

  if (inQuotes) {
    errors.push(`${tableName} CSV has an unclosed quoted field.`);
    return null;
  }

  if (currentCells.length > 0 || !atFieldStart || justClosedQuote) {
    currentCells.push(field);
    rows.push({ cells: currentCells, hadQuotes: rowHadQuotes });
  }

  while (
    rows.length > 0 &&
    !rows[rows.length - 1]!.hadQuotes &&
    rows[rows.length - 1]!.cells.length === 1 &&
    rows[rows.length - 1]!.cells[0]!.trim() === ""
  ) {
    rows.pop();
  }

  return rows.map((row) => [...row.cells]);
}

function parseCsvTable<TColumn extends string>(
  source: string,
  tableName: string,
  expectedColumns: readonly TColumn[],
  errors: string[],
): Record<TColumn, string>[] | null {
  const records = parseCsvRecords(source, tableName, errors);
  if (records === null || records.length === 0) {
    return null;
  }

  const header = records[0]!.map((col) => col.trim());
  const expectedSet = new Set<string>(expectedColumns);
  const indexByColumn = new Map<TColumn, number>();

  if (header.length !== expectedColumns.length) {
    errors.push(
      `${tableName} CSV header must contain columns: ${expectedColumns.join(", ")}.`,
    );
    return null;
  }

  for (let colIdx = 0; colIdx < header.length; colIdx += 1) {
    const colName = header[colIdx]!;
    if (
      !expectedSet.has(colName) ||
      indexByColumn.has(colName as TColumn)
    ) {
      errors.push(
        `${tableName} CSV header must contain exact unique columns: ${expectedColumns.join(", ")}.`,
      );
      return null;
    }
    indexByColumn.set(colName as TColumn, colIdx);
  }

  const mappedRows: Record<TColumn, string>[] = [];
  for (let rowIdx = 1; rowIdx < records.length; rowIdx += 1) {
    const record = records[rowIdx]!;
    if (record.length !== header.length) {
      errors.push(
        `${tableName} CSV row ${rowIdx + 1} has ${record.length} columns, expected ${header.length}.`,
      );
      continue;
    }

    const mapped = {} as Record<TColumn, string>;
    for (const col of expectedColumns) {
      mapped[col] = record[indexByColumn.get(col)!]!;
    }
    mappedRows.push(mapped);
  }

  return mappedRows;
}

function optionalCsvField(value: string): string | undefined {
  return value === "" ? undefined : value;
}

function parseFeaturedFlag(
  raw: string,
  entityLabel: string,
  id: string,
  errors: string[],
): boolean {
  const normalized = raw.trim();
  if (normalized === "true") return true;
  if (normalized === "false") return false;
  errors.push(
    `${entityLabel} "${id}" requires featured to be strictly "true" or "false" (received "${raw}").`,
  );
  return false;
}

function parsePipeIds(
  raw: string,
  entityLabel: string,
  id: string,
  errors: string[],
): string[] {
  if (raw.trim() === "") return [];
  const parts = raw.split("|").map((part) => part.trim());
  if (parts.some((part) => part === "")) {
    errors.push(
      `${entityLabel} "${id}" has an empty segment in technologyIds "${raw}".`,
    );
    return [];
  }
  return parts;
}

function parseSortablePeriod(
  id: string,
  startDate: IsoYearMonth,
  endDate: PeriodEnd | undefined,
): ParsedPeriod | null {
  const startBound = parseDateBound(startDate, "start");
  if (startBound === null) return null;

  if (endDate === undefined) {
    const effectiveEndBound = parseDateBound(startDate, "end");
    if (effectiveEndBound === null) return null;
    return { id, isOngoing: false, startBound, effectiveEndBound };
  }

  if (endDate === "ongoing") {
    return {
      id,
      isOngoing: true,
      startBound,
      effectiveEndBound: Number.POSITIVE_INFINITY,
    };
  }

  const endBound = parseDateBound(endDate, "end");
  if (endBound === null || endBound < startBound) return null;
  return { id, isOngoing: false, startBound, effectiveEndBound: endBound };
}

function sortReverseChronologically<
  T extends {
    readonly id: string;
    readonly startDate: IsoYearMonth;
    readonly endDate?: PeriodEnd;
  },
>(items: readonly T[]): T[] {
  const decorated = items.map((item, rowIndex) => ({
    item,
    rowIndex,
    period: parseSortablePeriod(item.id, item.startDate, item.endDate),
  }));

  decorated.sort((a, b) => {
    if (a.period !== null && b.period !== null) {
      const cmp = compareReverseChronology(a.period, b.period);
      if (cmp !== 0) return cmp;
    } else if (a.period !== null && b.period === null) {
      return -1;
    } else if (a.period === null && b.period !== null) {
      return 1;
    }
    return a.rowIndex - b.rowIndex;
  });

  return decorated.map((entry) => entry.item);
}

export function createPortfolioFromCsv(
  input: PortfolioCsvInput,
): PortfolioValidationResult {
  const csvErrors: string[] = [];

  const profileRows = parseCsvTable(
    input.profile,
    "profile",
    PROFILE_CSV_COLUMNS,
    csvErrors,
  );
  const technologyRows = parseCsvTable(
    input.technologies,
    "technologies",
    TECHNOLOGIES_CSV_COLUMNS,
    csvErrors,
  );
  const projectRows = parseCsvTable(
    input.projects,
    "projects",
    PROJECTS_CSV_COLUMNS,
    csvErrors,
  );
  const activityRows = parseCsvTable(
    input.activities,
    "activities",
    ACTIVITIES_CSV_COLUMNS,
    csvErrors,
  );
  const milestoneRows = parseCsvTable(
    input.milestones,
    "milestones",
    MILESTONES_CSV_COLUMNS,
    csvErrors,
  );

  if (profileRows !== null && profileRows.length !== 1) {
    csvErrors.push(
      `profile CSV must contain exactly 1 data row (received ${profileRows.length}).`,
    );
  }

  if (
    profileRows === null ||
    profileRows.length !== 1 ||
    technologyRows === null ||
    projectRows === null ||
    activityRows === null ||
    milestoneRows === null
  ) {
    return { ok: false, errors: Object.freeze(csvErrors) };
  }

  const profile = profileRows[0]!;
  const technologies: Technology[] = technologyRows.map((row) => ({
    id: row.id.trim(),
    name: row.name.trim(),
  }));

  const milestones: Milestone[] = milestoneRows.map((row) => ({
    id: row.id.trim(),
    title: row.title,
    organization: row.organization,
    category: row.category.trim() as MilestoneCategory,
    startDate: row.startDate.trim(),
    endDate: optionalCsvField(row.endDate.trim()),
    summary: row.summary,
    featured: parseFeaturedFlag(
      row.featured,
      "Milestone",
      row.id.trim(),
      csvErrors,
    ),
  }));

  const activities: Activity[] = activityRows.map((row) => ({
    id: row.id.trim(),
    title: row.title,
    role: row.role,
    organization: row.organization,
    startDate: row.startDate.trim(),
    endDate: optionalCsvField(row.endDate.trim()),
    summary: row.summary,
    imageSrc: optionalCsvField(row.imageSrc),
    imageAlt: optionalCsvField(row.imageAlt),
    url: optionalCsvField(row.url),
    milestoneId: optionalCsvField(row.milestoneId.trim()),
    technologyIds: parsePipeIds(
      row.technologyIds,
      "Activity",
      row.id.trim(),
      csvErrors,
    ),
    featured: parseFeaturedFlag(
      row.featured,
      "Activity",
      row.id.trim(),
      csvErrors,
    ),
  }));

  const projects: Project[] = projectRows.map((row) => ({
    id: row.id.trim(),
    title: row.title,
    summary: row.summary,
    status: row.status.trim() as ProjectStatus,
    startDate: row.startDate.trim(),
    endDate: optionalCsvField(row.endDate.trim()),
    technologyIds: parsePipeIds(
      row.technologyIds,
      "Project",
      row.id.trim(),
      csvErrors,
    ),
    milestoneId: optionalCsvField(row.milestoneId.trim()),
    links: {
      repositoryUrl: optionalCsvField(row.repositoryUrl),
      documentationUrl: optionalCsvField(row.documentationUrl),
      deploymentUrl: optionalCsvField(row.deploymentUrl),
    },
    featured: parseFeaturedFlag(
      row.featured,
      "Project",
      row.id.trim(),
      csvErrors,
    ),
  }));

  const domainResult = createPortfolio({
    vukio: {
      fullName: profile.fullName,
      alias: profile.alias,
      domain: profile.domain,
      headline: profile.headline,
      bio: profile.bio,
      location: profile.location,
      cvUrl: profile.cvUrl,
      portraitSrc: profile.portraitSrc,
      portraitAlt: profile.portraitAlt,
    },
    technologies,
    trajectory: { milestones: sortReverseChronologically(milestones) },
    activities: sortReverseChronologically(activities),
    projects: sortReverseChronologically(projects),
  });

  if (csvErrors.length > 0) {
    const mergedErrors = domainResult.ok
      ? csvErrors
      : [...csvErrors, ...domainResult.errors];
    return { ok: false, errors: Object.freeze(mergedErrors) };
  }

  return domainResult;
}
