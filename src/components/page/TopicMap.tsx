"use client";

import { useState } from "react";
import { SYLLABUS_NODES } from "@/lib/syllabus";

const R = 41;
const POINTS = SYLLABUS_NODES.map((_, i) => {
  const a = ((i * 40 - 90) * Math.PI) / 180;
  return { x: +(50 + R * Math.cos(a)).toFixed(3), y: +(50 + R * Math.sin(a)).toFixed(3) };
});

/** Nine topics around one subject. Pick one to read about it. */
export function TopicMap() {
  const [active, setActive] = useState(0);
  const node = SYLLABUS_NODES[active];

  return (
    <div className="pg-map">
      <div className="pg-map__wheel" role="group" aria-label="Syllabus topics">
        <svg viewBox="0 0 100 100" aria-hidden>
          <circle cx="50" cy="50" r={R} />
          <circle cx="50" cy="50" r="28" strokeDasharray="0.4 1.4" />
          {POINTS.map((p, i) => (
            <line key={i} x1="50" y1="50" x2={p.x} y2={p.y} className={i === active ? "is-on" : undefined} />
          ))}
        </svg>
        <div className="pg-map__hub" aria-hidden>
          <strong>Islamiyat</strong>
          <span>2058</span>
        </div>
        {SYLLABUS_NODES.map((n, i) => (
          <button
            key={n.id}
            type="button"
            className="pg-map__node"
            style={{ left: `${POINTS[i].x}%`, top: `${POINTS[i].y}%` }}
            aria-pressed={i === active}
            aria-label={`${n.title}, Paper ${n.paper}`}
            onClick={() => setActive(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="widget-glass-card pg-map__panel" aria-live="polite">
        <p className="pg-map__paper">Paper {node.paper}</p>
        <h3>{node.title}</h3>
        <p className="pg-map__intro">{node.intro}</p>
        <div className="pg-map__books">
          <span>{node.companions.length > 1 ? "Companion books" : "Companion book"}</span>
          {node.companions.map((c) => (
            <p key={c}>{c.replace(" — ", ": ")}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
