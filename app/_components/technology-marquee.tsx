import { Badge } from "@/components/ui/badge";
import type { Technology } from "@/domain/portfolio";

export function TechnologyMarquee({
  technologies,
}: {
  readonly technologies: readonly Technology[];
}) {
  return (
    <div className="carousel-fade overflow-hidden py-1">
      <div className="carousel-track flex w-max items-center">
        <div className="flex shrink-0 items-center gap-2.5 pr-2.5">
          <ul
            aria-label="Tecnologías"
            className="flex shrink-0 items-center gap-2.5"
          >
            {technologies.map((tech) => (
              <li key={tech.id} className="shrink-0">
                <Badge>{tech.name}</Badge>
              </li>
            ))}
          </ul>
          {technologies.map((tech) => (
            <Badge
              key={`${tech.id}-repeat`}
              aria-hidden="true"
              className="shrink-0"
            >
              {tech.name}
            </Badge>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-2.5 pr-2.5"
        >
          {technologies.map((tech) => (
            <Badge key={`${tech.id}-clone-a`} className="shrink-0">
              {tech.name}
            </Badge>
          ))}
          {technologies.map((tech) => (
            <Badge key={`${tech.id}-clone-b`} className="shrink-0">
              {tech.name}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
