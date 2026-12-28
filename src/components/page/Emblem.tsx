import type { LucideIcon } from "lucide-react";

const C = 240;

function pt(r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(C + r * Math.cos(a)).toFixed(2)},${(C + r * Math.sin(a)).toFixed(2)}`;
}

/** Closed star polygon {n/k}; returns one path per loop. */
function star(n: number, k: number, r: number, offset = 0): string[] {
  const seen = new Set<number>();
  const loops: string[] = [];
  for (let s = 0; s < n; s++) {
    if (seen.has(s)) continue;
    const pts: string[] = [];
    let i = s;
    do {
      seen.add(i);
      pts.push(pt(r, (i * 360) / n + offset));
      i = (i + k) % n;
    } while (i !== s);
    loops.push(`M${pts.join("L")}Z`);
  }
  return loops;
}

const OUTER = star(8, 2, 188);
const WEAVE = star(16, 6, 188, 11.25);
const INNER = star(8, 3, 112, 22.5);

export type EmblemProps = {
  icon: LucideIcon;
  /** Points on the ring. The count always means something (nine topics, seven days). */
  points: number;
  /** Which of them are lit. */
  lit?: number[];
};

/** Eight-fold star drawn in thin lines around one glass tile. */
export function Emblem({ icon: Icon, points, lit }: EmblemProps) {
  const isLit = (i: number) => (lit ? lit.includes(i) : true);
  return (
    <div className="pg-emblem" aria-hidden>
      <div className="pg-emblem__glow" />
      <svg viewBox="0 0 480 480" className="pg-emblem__svg">
        <circle cx={C} cy={C} r="226" className="pg-emblem__ticks" />
        <circle cx={C} cy={C} r="188" className="pg-emblem__ring" pathLength={1} />
        {WEAVE.map((d) => (
          <path key={d} d={d} className="pg-emblem__weave" pathLength={1} />
        ))}
        {OUTER.map((d) => (
          <path key={d} d={d} className="pg-emblem__star" pathLength={1} />
        ))}
        {INNER.map((d) => (
          <path key={d} d={d} className="pg-emblem__star pg-emblem__star--inner" pathLength={1} />
        ))}
        {Array.from({ length: points }, (_, i) => {
          const [cx, cy] = pt(226, (i * 360) / points).split(",");
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={isLit(i) ? 5.5 : 3.5}
              className={`pg-emblem__point${isLit(i) ? " is-lit" : ""}`}
              style={{ animationDelay: `${300 + i * 40}ms` }}
            />
          );
        })}
      </svg>
      <span className="pg-emblem__tile">
        <Icon strokeWidth={1.4} />
      </span>
    </div>
  );
}
