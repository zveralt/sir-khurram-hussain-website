"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useRef } from "react";
import { type Scene, ScrollScene } from "@/components/motion/ScrollScene";
import { METHOD_STEPS } from "@/lib/method";
import { drawAt, restAt } from "@/components/home/movement-drawing";

const STEPS = METHOD_STEPS.length;
const WORDS = [
  { word: "Revelation", x: 88, y: 84 },
  { word: "Community", x: 312, y: 84 },
  { word: "Practice", x: 312, y: 328 },
  { word: "Belief", x: 88, y: 328 },
];
const PARTS = ["Knowledge", "Evidence", "Explanation", "Close"];

/** Pinned scene: one drawing goes from an idea to a finished answer. Unpinned, it is four drawings in a list. */
export function FourMovements() {
  return (
    <section id="approach" className="section-anchor story-method">
      <ScrollScene steps={STEPS} className="story-method__scene" stage={Stage} />
    </section>
  );
}

function Stage({ step, pinned, progress, goTo }: Scene) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const svg = el?.querySelector<SVGSVGElement>(".movements__live svg");
    if (!el || !svg) return;
    const paint = painter(svg);
    const show = (p: number) => {
      el.style.setProperty("--p", p.toFixed(4));
      paint(restAt(p, STEPS), p * STEPS - (STEPS - 1));
    };
    show(progress.get());
    return progress.on("change", show);
  }, [progress]);

  return (
    <div ref={root} className="shell movements">
      <h2>
        Four movements. <span className="widget-section-header__title-gradient">One discipline.</span>
      </h2>
      <div className="movements__live" aria-hidden>
        <Drawing v={0} />
      </div>
      <ol className="movements__steps">
        {METHOD_STEPS.map((s, i) => (
          <li key={s.id} data-at={i === step ? "now" : i < step ? "before" : "after"} inert={pinned && i !== step}>
            <div className="movements__still" aria-hidden>
              <Drawing v={i} />
            </div>
            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="movements__ticks" role="group" aria-label="The four movements">
        {METHOD_STEPS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            style={{ "--i": i } as CSSProperties}
            aria-current={i === step ? "step" : undefined}
            onClick={() => goTo(i)}
          >
            <i aria-hidden />
            <span>{s.title}</span>
          </button>
        ))}
      </div>
      <Link href="/how-he-teaches#learning-path" className="pg-link movements__more">
        Follow the whole learning journey <span className="arrow">→</span>
      </Link>
    </div>
  );
}

function Drawing({ v }: { v: number }) {
  const d = drawAt(v);
  return (
    <svg viewBox="0 0 400 400" className="movement-art">
      <path data-k="outline" className="movement-art__outline" d={d.outline} />
      <path data-k="spine" className="movement-art__spine" d="M200 113V313" opacity={d.spine} />
      {d.lines.map((l, i) => (
        <path key={i} data-k="line" className={Math.floor(i / 3) === 1 ? "is-source" : undefined} d={l} />
      ))}
      <g data-k="words" opacity={d.words} textAnchor="middle">
        {WORDS.map((w) => (
          <text key={w.word} x={w.x} y={w.y}>
            {w.word}
          </text>
        ))}
      </g>
      <g data-k="parts" opacity={d.parts}>
        {PARTS.map((part, i) => (
          <text key={part} x={92} y={44 + i * 84}>
            {part}
          </text>
        ))}
      </g>
      <g data-k="face" className="movement-art__clock" opacity={d.face} transform="translate(334 48)">
        <circle r="37" />
        <circle r="28" className="movement-art__track" />
        <circle
          data-k="ring"
          r="28"
          className="movement-art__ring"
          pathLength={1}
          strokeDashoffset={d.ring}
          transform="rotate(-90)"
        />
        <path data-k="tick" className="movement-art__tick" d="M-11 1L-3 9L12 -8" pathLength={1} strokeDashoffset={d.tick} />
      </g>
    </svg>
  );
}

/** Moves the strokes already on the page, without a React render on every frame. Writes only what changed. */
function painter(svg: SVGSVGElement) {
  const part = (k: string) => svg.querySelector(`[data-k="${k}"]`);
  const lines = [...svg.querySelectorAll('[data-k="line"]')];
  const fades = (["spine", "words", "parts", "face"] as const).map((k) => [part(k), k] as const);
  const [outline, ring, tick] = ["outline", "ring", "tick"].map(part);
  const last = new Map<Element, string>();
  const set = (el: Element | null, name: string, value: string | number) => {
    const next = String(value);
    if (!el || last.get(el) === next) return;
    last.set(el, next);
    el.setAttribute(name, next);
  };
  return (v: number, clock: number) => {
    const d = drawAt(v, clock);
    set(outline, "d", d.outline);
    lines.forEach((l, i) => set(l, "d", d.lines[i]));
    for (const [el, k] of fades) set(el, "opacity", d[k]);
    set(ring, "stroke-dashoffset", d.ring);
    set(tick, "stroke-dashoffset", d.tick);
  };
}
