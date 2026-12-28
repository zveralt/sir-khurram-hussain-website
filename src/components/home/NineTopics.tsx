"use client";

import { type KeyboardEvent, useRef, useState } from "react";
import { GhostLink } from "@/components/page/BookButton";
import { COURSE_HREF } from "@/lib/navigation";
import { SYLLABUS_NODES } from "@/lib/syllabus";

const R = 39;
/** The two paper arcs, just outside the hub. */
const HUB = 20.5;
const COUNT = SYLLABUS_NODES.length;
const FIRST_PAPER = SYLLABUS_NODES.filter((n) => n.paper === "1").length;

const at = (i: number, r = R) => {
  const a = ((i * (360 / COUNT) - 90) * Math.PI) / 180;
  return { x: +(50 + r * Math.cos(a)).toFixed(3), y: +(50 + r * Math.sin(a)).toFixed(3) };
};
/** The part of the ring that belongs to one paper, from halfway before its first topic to halfway after its last. */
const arc = (from: number, to: number) => {
  const a = at(from - 0.42, HUB);
  const b = at(to + 0.42, HUB);
  return `M${a.x} ${a.y}A${HUB} ${HUB} 0 ${to - from + 0.84 > COUNT / 2 ? 1 : 0} 1 ${b.x} ${b.y}`;
};
const PAPERS = [
  { paper: "1", d: arc(0, FIRST_PAPER - 1) },
  { paper: "2", d: arc(FIRST_PAPER, COUNT - 1) },
];

/** Names short enough to sit on the map. The full title opens beside it. */
const SHORT: Record<string, string> = {
  "quranic-passages": "Passages",
  "quran-history": "Qur’an history",
  seerah: "Seerah",
  "first-community": "First community",
  hadith: "Hadith",
  "hadith-history": "Hadith history",
  caliphs: "Caliphs",
  articles: "Articles of Faith",
  pillars: "Pillars",
};

/** The syllabus as one round map. Pick a topic and its details open beside it. */
export function NineTopics() {
  const [active, setActive] = useState(0);
  const nodes = useRef<(HTMLButtonElement | null)[]>([]);
  const node = SYLLABUS_NODES[active];

  const onKeyDown = (e: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const next = (active + by + COUNT) % COUNT;
    setActive(next);
    nodes.current[next]?.focus({ preventScroll: true });
  };

  return (
    <section id="syllabus" className="section-anchor story-topics">
      <div className="shell topics">
        <div className="topics__head">
          <h2>
            Nine topics. <span className="widget-section-header__title-gradient">One subject.</span>
          </h2>
          <p>Everything Cambridge 2058 asks for, across two papers. Pick a topic.</p>
        </div>
        <div className="topics__map" role="group" aria-label="Syllabus topics" onKeyDown={onKeyDown}>
          <svg viewBox="0 0 100 100" aria-hidden>
            <circle cx="50" cy="50" r={R} />
            {PAPERS.map((p) => (
              <path key={p.paper} d={p.d} className={p.paper === node.paper ? "is-on" : undefined} />
            ))}
            {SYLLABUS_NODES.map((n, i) => {
              const a = at(i, HUB);
              const b = at(i);
              return <line key={n.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={i === active ? "is-on" : undefined} />;
            })}
          </svg>
          <div className="topics__hub" aria-hidden>
            <strong>Paper {node.paper}</strong>
            <span>Islamiyat 2058</span>
          </div>
          {SYLLABUS_NODES.map((n, i) => (
            <button
              key={n.id}
              ref={(el) => {
                nodes.current[i] = el;
              }}
              type="button"
              className="topics__node"
              style={{ left: `${at(i).x}%`, top: `${at(i).y}%` }}
              data-top={at(i).y < 25 || undefined}
              aria-pressed={i === active}
              aria-label={`${n.title}, Paper ${n.paper}`}
              onClick={() => setActive(i)}
            >
              <b>{i + 1}</b>
              <span>{SHORT[n.id]}</span>
            </button>
          ))}
        </div>
        <div className="topics__detail" aria-live="polite">
          <div key={node.id}>
            <h3>{node.title}</h3>
            <p>{node.intro}</p>
            <p className="topics__books">
              <span>{node.companions.length > 1 ? "Companion books" : "Companion book"}</span>
              {node.companions.map((c) => c.replace(" — ", ": ")).join(" and ")}
            </p>
          </div>
        </div>
        <div className="topics__more">
          <GhostLink href={COURSE_HREF}>See the course</GhostLink>
        </div>
      </div>
    </section>
  );
}
