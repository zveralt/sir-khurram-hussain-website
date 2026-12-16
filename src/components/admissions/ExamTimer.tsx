"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const PRESETS = [
  { id: "p1", label: "Paper 1", minutes: 90 },
  { id: "p2", label: "Paper 2", minutes: 90 },
  { id: "q", label: "One question", minutes: 25 },
];

function fmt(total: number) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

/** Countdown timer for timed Islamiyat practice. Nothing is stored. */
export function ExamTimer() {
  const [preset, setPreset] = useState(PRESETS[0]);
  const [left, setLeft] = useState(PRESETS[0].minutes * 60);
  const [running, setRunning] = useState(false);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) return;
    tick.current = setInterval(() => {
      setLeft((v) => {
        if (v <= 1) {
          setRunning(false);
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => {
      if (tick.current) clearInterval(tick.current);
    };
  }, [running]);

  const choose = (p: (typeof PRESETS)[number]) => {
    setPreset(p);
    setRunning(false);
    setLeft(p.minutes * 60);
  };

  const pct = 1 - left / (preset.minutes * 60);

  return (
    <div className="exam-timer">
      <div className="exam-timer__presets" role="radiogroup" aria-label="Timer length">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={preset.id === p.id}
            className={`orientation-toggle__opt${preset.id === p.id ? " is-active" : ""}`}
            onClick={() => choose(p)}
          >
            {p.label} · {p.minutes} min
          </button>
        ))}
      </div>
      <p className="exam-timer__clock font-display" aria-live="polite">
        {left === 0 ? "Time’s up" : fmt(left)}
      </p>
      <div className="exam-timer__track" aria-hidden>
        <span style={{ transform: `scaleX(${pct})` }} />
      </div>
      <div className="exam-timer__actions">
        <button type="button" className="btn btn-primary" onClick={() => setRunning((r) => !r)} disabled={left === 0}>
          {running ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
          {running ? "Pause" : left === preset.minutes * 60 ? "Start" : "Resume"}
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => choose(preset)}>
          <RotateCcw className="h-4 w-4" aria-hidden /> Reset
        </button>
      </div>
      <p className="exam-timer__hint">
        Check the current paper durations in the Cambridge syllabus before a full mock.
      </p>
    </div>
  );
}
