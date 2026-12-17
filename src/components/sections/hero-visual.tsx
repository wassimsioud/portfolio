/**
 * Lightweight SVG illustration of a retrieval-augmented generation pipeline:
 * five layers of nodes (documents → embeddings → retrieval → LLM → answer)
 * with one highlighted path along which data "flows". Pure SVG + CSS,
 * no JavaScript, and the animation stops under prefers-reduced-motion.
 */

const COLUMNS = [
  { x: 36, count: 4 },
  { x: 118, count: 5 },
  { x: 200, count: 3 },
  { x: 282, count: 4 },
  { x: 364, count: 1 },
];

const HEIGHT = 240;

function nodeY(count: number, index: number) {
  const gap = HEIGHT / (count + 1);
  return gap * (index + 1);
}

/** Node index highlighted in each column — forms the active path. */
const PATH = [1, 2, 1, 2, 0];

interface HeroVisualProps {
  caption: string;
  stages: string[];
}

export function HeroVisual({ caption, stages }: HeroVisualProps) {
  const nodes = COLUMNS.map((col) =>
    Array.from({ length: col.count }, (_, i) => ({ x: col.x, y: nodeY(col.count, i) })),
  );

  const edges: { x1: number; y1: number; x2: number; y2: number; active: boolean }[] = [];
  for (let c = 0; c < nodes.length - 1; c++) {
    for (let a = 0; a < nodes[c].length; a++) {
      for (let b = 0; b < nodes[c + 1].length; b++) {
        edges.push({
          x1: nodes[c][a].x,
          y1: nodes[c][a].y,
          x2: nodes[c + 1][b].x,
          y2: nodes[c + 1][b].y,
          active: PATH[c] === a && PATH[c + 1] === b,
        });
      }
    }
  }

  return (
    <figure className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(60%_60%_at_60%_40%,color-mix(in_srgb,var(--indigo)_22%,transparent),transparent_70%)] blur-2xl"
      />
      <div className="glass rounded-2xl border border-border-strong p-5 shadow-[0_24px_80px_-32px_rgb(2_6_23/0.55)] sm:p-6">
        <figcaption className="mb-4 flex items-center gap-2 text-xs text-muted">
          <span className="size-1.5 rounded-full bg-cyan animate-pulse-soft" aria-hidden="true" />
          {caption}
        </figcaption>

        <svg
          viewBox={`0 0 400 ${HEIGHT}`}
          className="h-auto w-full"
          role="img"
          aria-label={`${caption}: ${stages.join(" → ")}`}
        >
          <defs>
            <linearGradient id="hero-flow" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="var(--indigo)" />
              <stop offset="100%" stopColor="var(--cyan)" />
            </linearGradient>
          </defs>

          {edges
            .filter((e) => !e.active)
            .map(({ x1, y1, x2, y2 }, i) => (
              <line
                key={`e-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="var(--border-strong)"
                strokeWidth={0.75}
              />
            ))}

          {edges
            .filter((e) => e.active)
            .map(({ x1, y1, x2, y2 }, i) => (
              <g key={`a-${i}`}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#hero-flow)" strokeOpacity={0.35} strokeWidth={2} />
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="url(#hero-flow)"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeDasharray="4 8"
                  className="animate-flow"
                />
              </g>
            ))}

          {nodes.map((col, c) =>
            col.map((n, i) => {
              const active = PATH[c] === i;
              const last = c === nodes.length - 1;
              return (
                <g key={`n-${c}-${i}`}>
                  {active ? (
                    <circle cx={n.x} cy={n.y} r={last ? 13 : 10} fill="var(--indigo)" opacity={0.14} />
                  ) : null}
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={last ? 7 : 5}
                    fill={active ? (c >= 3 ? "var(--cyan)" : "var(--indigo)") : "var(--surface)"}
                    stroke={active ? "none" : "var(--border-strong)"}
                    strokeWidth={1.25}
                  />
                </g>
              );
            }),
          )}
        </svg>

        <ol className="mt-4 grid grid-cols-5 gap-1 text-center font-mono text-[10px] leading-tight text-subtle sm:text-[11px]">
          {stages.map((stage, i) => (
            <li key={stage} className="flex flex-col items-center gap-1">
              <span className="text-[9px] text-indigo-text/80">{String(i + 1).padStart(2, "0")}</span>
              <span className="break-words">{stage}</span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
