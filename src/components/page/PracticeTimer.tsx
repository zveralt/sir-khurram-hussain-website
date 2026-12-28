"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

const PRESETS = [
  { id: "p1", label: "Paper 1", minutes: 90 },
  { id: "p2", label: "Paper 2", minutes: 90 },
  { id: "half", label: "Short practice", minutes: 30 },
];

const RING = 2 * Math.PI * 92;

function format(total: number) {
  const h = Math.floor(total / 3600);
  const pad = (n: number) => String(n).padStart(2, "0");
  const rest = `${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
  return h > 0 ? `${h}:${rest}` : rest;
}

/** Countdown for a timed paper. It follows the clock, so a sleeping tab stays correct. Nothing is stored. */
export function PracticeTimer() {
  const [preset, setPreset] = useState(PRESETS[0]);
  const [left, setLeft] = useState(PRESETS[0].minutes * 60);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const total = preset.minutes * 60;
  const running = endsAt !== null;

  useEffect(() => {
    if (endsAt === null) return;
    const tick = setInterval(() => {
      const next = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
      setLeft(next);
      if (next === 0) setEndsAt(null);
    }, 250);
    return () => clearInterval(tick);
  }, [endsAt]);

  const reset = (p: (typeof PRESETS)[number]) => {
    setPreset(p);
    setEndsAt(null);
    setLeft(p.minutes * 60);
  };

  return (
    <div className="widget-glass-card pg-timer">
      <div className="pg-timer__dial">
        <svg viewBox="0 0 200 200" aria-hidden>
          <circle className="pg-timer__ticks" cx="100" cy="100" r="80" pathLength={180} strokeDasharray="0.45 2.55" />
          <circle className="pg-timer__track" cx="100" cy="100" r="92" />
          <circle
            className="pg-timer__left"
            cx="100"
            cy="100"
            r="92"
            strokeDasharray={RING}
            strokeDashoffset={RING * (1 - left / total)}
          />
        </svg>
        <p className="pg-timer__clock" role="timer" aria-label={`${format(left)} left`}>
          {left === 0 ? "Done" : format(left)}
          <small>{left === 0 ? "Pens down" : preset.label}</small>
        </p>
      </div>
      <div>
        <h3>Set the clock, then write.</h3>
        <p className="pg-timer__hint">
          Put your notes away and open a paper you haven’t seen. When the ring closes, stop, and mark your answer against
          the mark scheme.
        </p>
        <div className="pg-timer__row" role="group" aria-label="Timer length">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={preset.id === p.id}
              className={`orientation-toggle__opt${preset.id === p.id ? " is-active" : ""}`}
              onClick={() => reset(p)}
            >
              {p.label}, {p.minutes} min
            </button>
          ))}
        </div>
        <div className="pg-timer__row">
          <button
            type="button"
            className="btn btn-ghost"
            disabled={left === 0}
            onClick={() => setEndsAt(running ? null : Date.now() + left * 1000)}
          >
            {running ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
            {running ? "Pause" : left === total ? "Start" : "Resume"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => reset(preset)}>
            <RotateCcw className="h-4 w-4" aria-hidden /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}
