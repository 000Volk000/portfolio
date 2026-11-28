import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { BrandMonogram } from "@/components/ui/brand-mark";
import { Button } from "@/components/ui/button";
import { Surface, SurfaceInset } from "@/components/ui/surface";
import {
  formatPeriod,
  type Activity,
  type Milestone,
  type Technology,
  type TechnologyId,
} from "@/domain/portfolio";

function ExternalArrowIcon() {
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

export interface ActivityCardProps {
  readonly activity: Activity;
  readonly index: number;
  readonly technologyById: ReadonlyMap<TechnologyId, Technology>;
  readonly linkedMilestone?: Milestone;
}

/**
 * Concentric Activity card (28px - 16px = 12px) alternating 16:10 media left/right on md+
 * while stacking media above copy on narrow viewports.
 */
export function ActivityCard({
  activity,
  index,
  technologyById,
  linkedMilestone,
}: ActivityCardProps) {
  const mediaSide = index % 2 === 0 ? "left" : "right";
  const periodLabel = formatPeriod(activity.startDate, activity.endDate);
  const gridColsClass =
    mediaSide === "left"
      ? "md:grid-cols-[minmax(0,9fr)_minmax(0,11fr)]"
      : "md:grid-cols-[minmax(0,11fr)_minmax(0,9fr)]";
  const mediaOrderClass = mediaSide === "left" ? "md:order-1" : "md:order-2";
  const copyOrderClass = mediaSide === "left" ? "md:order-2" : "md:order-1";
  const hasFooter = activity.technologyIds.length > 0 || Boolean(activity.url);

  return (
    <Surface
      as="article"
      elevation={1}
      radius={28}
      padding={16}
      data-media-side={mediaSide}
    >
      <div className={`grid grid-cols-1 gap-5 md:items-center ${gridColsClass}`}>
        <SurfaceInset
          className={`relative aspect-[16/10] w-full overflow-hidden border border-border-default bg-surface-2 ${mediaOrderClass}`}
        >
          {activity.imageSrc ? (
            <Image
              src={activity.imageSrc}
              alt={activity.imageAlt ?? ""}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              unoptimized={!activity.imageSrc.startsWith("/")}
              className="object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full flex-col justify-between p-4 sm:p-5"
              style={{
                backgroundImage:
                  "linear-gradient(145deg in oklch, var(--bg-surface-2), var(--bg-surface-3))",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-accent">
                  v_
                </span>
                <span className="font-mono text-xs text-muted">
                  {periodLabel}
                </span>
              </div>
              <div className="flex items-center justify-center">
                <BrandMonogram className="size-11" />
              </div>
              <p className="truncate font-mono text-xs text-foreground-secondary">
                {activity.role} · {activity.organization}
              </p>
            </div>
          )}
        </SurfaceInset>

        <div className={`flex flex-col justify-between gap-4 ${copyOrderClass}`}>
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge tone="emerald">{activity.role}</Badge>
              <span className="font-mono text-xs text-muted">
                {periodLabel}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h3
                className="font-sans font-bold tracking-tight text-foreground"
                style={{ fontSize: "var(--text-h3)", lineHeight: 1.25 }}
              >
                {activity.title}
              </h3>
              <p className="font-mono text-xs font-medium text-accent">
                {activity.organization}
              </p>
            </div>

            <p
              className="text-sm text-foreground-secondary"
              style={{ lineHeight: 1.6 }}
            >
              {activity.summary}
            </p>

            {linkedMilestone ? (
              <p className="font-mono text-xs text-muted">
                Hito: {linkedMilestone.title}
              </p>
            ) : null}
          </div>

          {hasFooter ? (
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border-subtle pt-3.5">
              {activity.technologyIds.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {activity.technologyIds.map((techId) => {
                    const tech = technologyById.get(techId);
                    return (
                      <Badge key={techId}>{tech ? tech.name : techId}</Badge>
                    );
                  })}
                </div>
              ) : (
                <span />
              )}

              {activity.url ? (
                <Button
                  variant="secondary"
                  href={activity.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs"
                >
                  <span>Ver actividad</span>
                  <ExternalArrowIcon />
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </Surface>
  );
}
