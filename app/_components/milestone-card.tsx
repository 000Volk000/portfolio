import { Badge } from "@/components/ui/badge";
import { Surface } from "@/components/ui/surface";
import {
  formatPeriod,
  type Milestone,
  type MilestoneCategory,
} from "@/domain/portfolio";

export const MILESTONE_CATEGORY_LABELS: Record<MilestoneCategory, string> = {
  academic: "Formación académica",
  community: "Comunidad",
  experience: "Experiencia profesional",
};

export interface MilestoneCardProps {
  readonly milestone: Milestone;
}

export function MilestoneCard({ milestone }: MilestoneCardProps) {
  const periodLabel = formatPeriod(milestone.startDate, milestone.endDate);

  return (
    <Surface
      as="article"
      elevation={1}
      radius={28}
      padding={20}
      className="flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge tone="emerald">
          {MILESTONE_CATEGORY_LABELS[milestone.category]}
        </Badge>
        <span className="font-mono text-xs text-muted">{periodLabel}</span>
      </div>

      <div className="flex flex-col gap-1">
        <h3
          className="font-sans font-bold tracking-tight text-foreground"
          style={{ fontSize: "var(--text-h3)", lineHeight: 1.25 }}
        >
          {milestone.title}
        </h3>
        <p className="font-mono text-xs font-medium text-accent">
          {milestone.organization}
        </p>
      </div>

      <p
        className="max-w-3xl text-sm text-foreground-secondary"
        style={{ lineHeight: 1.6 }}
      >
        {milestone.summary}
      </p>
    </Surface>
  );
}
