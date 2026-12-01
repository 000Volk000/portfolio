export function HomelabArchitectureDiagram() {
  return (
    <svg
      role="img"
      aria-label="Arquitectura del laboratorio K3s bare-metal: entrada DNS y SSL, clúster K3s sobre Linux bare-metal y entrega continua con Argo Workflows"
      viewBox="0 0 460 124"
      fill="none"
      className="block h-auto w-full mix-blend-multiply dark:mix-blend-normal"
    >
      <g aria-hidden="true">
        <rect
          width="460"
          height="124"
          className="fill-white dark:fill-surface-2"
        />

        <rect
          x="16"
          y="30"
          width="124"
          height="64"
          rx="8"
          className="fill-surface-1 stroke-border-default dark:fill-surface-3"
          strokeWidth={1.5}
        />
        <text
          x="78"
          y="56"
          textAnchor="middle"
          className="fill-foreground font-mono text-[11px] font-medium"
        >
          Red y entrada
        </text>
        <text
          x="78"
          y="74"
          textAnchor="middle"
          className="fill-muted font-mono text-[9.5px] font-normal"
        >
          DNS · Certificados SSL
        </text>

        <path
          d="M140 62H165"
          className="stroke-border-strong"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
        <path
          d="M161 57.5L166 62L161 66.5"
          className="stroke-border-strong"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <rect
          x="168"
          y="22"
          width="124"
          height="80"
          rx="8"
          className="fill-accent-soft stroke-border-strong"
          strokeWidth={1.5}
        />
        <text
          x="230"
          y="48"
          textAnchor="middle"
          className="fill-foreground font-mono text-[11.5px] font-medium"
        >
          Clúster K3s
        </text>
        <text
          x="230"
          y="66"
          textAnchor="middle"
          className="fill-accent font-mono text-[9.5px] font-normal"
        >
          Linux · Bare-metal
        </text>
        <text
          x="230"
          y="84"
          textAnchor="middle"
          className="fill-muted font-mono text-[9px] font-normal"
        >
          Contenedores Docker
        </text>

        <path
          d="M292 62H317"
          className="stroke-accent"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
        <path
          d="M313 57.5L318 62L313 66.5"
          className="stroke-accent"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <rect
          x="320"
          y="30"
          width="124"
          height="64"
          rx="8"
          className="fill-surface-1 stroke-border-default dark:fill-surface-3"
          strokeWidth={1.5}
        />
        <text
          x="382"
          y="56"
          textAnchor="middle"
          className="fill-foreground font-mono text-[11px] font-medium"
        >
          Entrega continua
        </text>
        <text
          x="382"
          y="74"
          textAnchor="middle"
          className="fill-muted font-mono text-[9.5px] font-normal"
        >
          Argo Workflows
        </text>
      </g>
    </svg>
  );
}
