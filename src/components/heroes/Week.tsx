"use client";

import { useState, useSyncExternalStore } from "react";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

type Way = { label: string; where: string; note: string; time: string };
type Props = { main: string[]; extra: string[]; ways: Record<"campus" | "online", Way> };

/** The day in Karachi, where the timetable is set. Unknown until the page is in the browser. */
const today = () => new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Asia/Karachi" }).format(new Date());

/** Looks again when the visitor comes back to the tab, in case midnight has passed. */
function subscribe(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

export function Week({ main, extra, ways }: Props) {
  const [way, setWay] = useState<keyof typeof ways>("campus");
  const now = useSyncExternalStore(subscribe, today, () => null);
  const w = ways[way];

  return (
    <div className="week">
      <fieldset className="week__ways">
        <legend className="sr-only">How you join</legend>
        {(Object.keys(ways) as (keyof typeof ways)[]).map((k) => (
          <label key={k}>
            <input type="radio" name="week-way" value={k} checked={way === k} onChange={() => setWay(k)} />
            <span>{ways[k].label}</span>
          </label>
        ))}
      </fieldset>
      <ol className="week__days">
        {DAYS.map((d) => {
          const lit = main.includes(d);
          const kind = lit ? "lit" : extra.includes(d) ? "extra" : "rest";
          return (
            <li key={d} className={`week__day week__day--${kind}`} aria-current={now === d ? "date" : undefined}>
              <p className="week__name">
                <span aria-hidden>{d.slice(0, 3)}</span>
                <span className="sr-only">{d}</span>
              </p>
              {now === d ? <p className="week__today">Today</p> : null}
              {kind === "extra" ? <p className="week__note">Extra classes</p> : null}
              {lit ? (
                <p className="week__class" key={way}>
                  <strong>{w.where}</strong>
                  <span>{w.note}</span>
                  <span>{w.time}</span>
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
