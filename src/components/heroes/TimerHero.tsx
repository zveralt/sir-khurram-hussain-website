"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { HeroTitle } from "@/components/heroes/HeroCopy";

const PRESETS = [
  { id: "p1", label: "Paper 1", minutes: 90 },
  { id: "p2", label: "Paper 2", minutes: 90 },
  { id: "half", label: "Short practice", minutes: 30 },
];

function format(total: number) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const h = Math.floor(total / 3600);
  const rest = `${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
  return h > 0 ? `${h}:${rest}` : rest;
}

function spoken(total: number) {
  const m = Math.ceil(total / 60);
  return `${m} ${m === 1 ? "minute" : "minutes"} left`;
}

/** The working exam timer. One line on the dial for every minute. It follows the clock, so a sleeping tab stays right. */
export function TimerHero() {
  const [preset, setPreset] = useState(PRESETS[0]);
  const [left, setLeft] = useState(PRESETS[0].minutes * 60);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const total = preset.minutes * 60;
  const running = endsAt !== null;
  const done = left === 0;

  useEffect(() => {
    if (endsAt === null) return;
    const tick = setInterval(() => {
      const next = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setLeft(next);
      if (next === 0) setEndsAt(null);
    }, 250);
    return () => clearInterval(tick);
  }, [endsAt]);

  // The page goes quiet while it runs. The styles are in heroes-2.css.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-quiet", running);
    return () => document.documentElement.removeAttribute("data-quiet");
  }, [running]);

  // The time left takes over the browser tab, then hands the page title back.
  const tab = running ? `${format(left)} left` : done ? "Time’s up" : null;
  useEffect(() => {
    if (!tab) return;
    const before = document.title;
    document.title = tab;
    return () => {
      // Another page may already have set its own title.
      if (document.title === tab) document.title = before;
    };
  }, [tab]);

  const reset = (p: (typeof PRESETS)[number]) => {
    setPreset(p);
    setEndsAt(null);
    setLeft(p.minutes * 60);
  };

  return (
    <header id="timer" className="hero-timer">
      <div className="hero-timer__title hero-timer__quiet">
        <HeroTitle title="Practise like" accent="it’s exam day." />
      </div>
      <div className="hero-timer__dial">
        <svg viewBox="-100 -100 200 200" aria-hidden>
          {Array.from({ length: preset.minutes }, (_, i) => (
            <line
              key={`${preset.minutes}-${i}`}
              y1={i % 5 ? -84 : -80}
              y2="-96"
              transform={`rotate(${(i * 360) / preset.minutes})`}
              className={i < left / 60 ? "is-left" : undefined}
            />
          ))}
        </svg>
        <div className="hero-timer__face">
          <p>{done ? "Time’s up" : preset.label}</p>
          <p className="hero-timer__clock" role="timer" aria-label={done ? "Time’s up" : spoken(left)}>
            {format(left)}
          </p>
          <div className="hero-timer__buttons">
            <button
              type="button"
              className="hero-timer__go"
              onClick={() => {
                if (running) return setEndsAt(null);
                const from = done ? total : left;
                setLeft(from);
                setEndsAt(Date.now() + from * 1000);
              }}
            >
              {running ? <Pause aria-hidden /> : <Play aria-hidden />}
              {running ? "Pause" : done ? "Start again" : left === total ? "Start" : "Resume"}
            </button>
            {left !== total ? (
              <button type="button" className="hero-timer__reset" onClick={() => reset(preset)}>
                <RotateCcw aria-hidden />
                Reset
              </button>
            ) : null}
          </div>
        </div>
      </div>
      <fieldset className="hero-timer__lengths hero-timer__quiet" disabled={running}>
        <legend>How long?</legend>
        {PRESETS.map((p) => (
          <label key={p.id}>
            <input type="radio" name="length" checked={preset.id === p.id} onChange={() => reset(p)} />
            <span>
              {p.label} <small>{p.minutes} min</small>
            </span>
          </label>
        ))}
      </fieldset>
      <p className="hero-timer__hint hero-timer__quiet">
        Put your notes away and open a paper you haven’t seen. When the last line goes out, stop writing.
      </p>
      <p className="sr-only" role="status">
        {done ? "Time’s up. Stop writing." : running && left <= 300 ? "Five minutes left." : running ? "Timer running." : ""}
      </p>
    </header>
  );
}
