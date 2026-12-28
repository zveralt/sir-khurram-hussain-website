"use client";

import Link from "next/link";
import { useState } from "react";
import { feeRangeLabel, joinWords, networksLabel } from "@/lib/admissions";
import { type JoinWay, selectJoinWay } from "@/lib/join-way";
import { siteConfig } from "@/lib/site-config";

const t = siteConfig.teaching;
const days = joinWords(t.schedule.main);
const extra = `Extra classes on ${joinWords(t.schedule.extra)}. ${t.schedule.times ?? "Times are confirmed when you book."}`;

const WAYS: { id: JoinWay; label: string }[] = [
  { id: "campus", label: "On campus" },
  { id: "online", label: "Online" },
];

/** One switch. It changes the whole panel, and the booking form below follows it. */
export function JoinPanel() {
  const [way, setWay] = useState<JoinWay>("campus");

  const choose = (next: JoinWay) => {
    setWay(next);
    selectJoinWay(next);
  };

  return (
    <section id="join" className="section-anchor story-join">
      <div className="shell">
        <div className="surface-dark join" data-way={way}>
          <div className="join__lead">
            <h2>Campus or online?</h2>
            <fieldset className="join__switch">
              <legend className="sr-only">How you join</legend>
              {WAYS.map((w) => (
                <label key={w.id}>
                  <input type="radio" name="join-way" value={w.id} checked={way === w.id} onChange={() => choose(w.id)} />
                  <span>{w.label}</span>
                </label>
              ))}
            </fieldset>
          </div>
          <div className="join__ways">
            <dl data-on={way === "campus"} inert={way !== "campus"}>
              <div className="join__where">
                <dt>Where</dt>
                <dd>
                  <ul>
                    {siteConfig.campuses.locations.map((c) => (
                      <li key={c.id}>{c.name.replace("SKH ", "")}</li>
                    ))}
                  </ul>
                  <small>
                    Every {networksLabel()} campus in {siteConfig.campuses.city}, {t.batchesPerCampus} batches at each.
                  </small>
                </dd>
              </div>
              <Days />
              <Fee />
            </dl>
            <dl data-on={way === "online"} inert={way !== "online"}>
              <div className="join__where">
                <dt>Where</dt>
                <dd>
                  <strong>Live on {t.online.platform}</strong>
                  <small>From anywhere in Pakistan or abroad. The same teacher and the same weekly written practice.</small>
                </dd>
              </div>
              <Days />
              <Fee />
            </dl>
          </div>
          <div className="join__actions">
            <a href="#register" className="btn btn-primary">
              Book a free class <span className="arrow">→</span>
            </a>
            <Link href={way === "campus" ? "/fees" : "/online-classes"} className="pg-link">
              {way === "campus" ? "Campuses" : "How it works"} <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Days() {
  return (
    <div>
      <dt>Days</dt>
      <dd>
        <strong>{days}</strong>
        <small>{extra}</small>
      </dd>
    </div>
  );
}

function Fee() {
  return (
    <div>
      <dt>Fee</dt>
      <dd>
        <strong>{feeRangeLabel()}</strong>
        <small>{t.fees.note}</small>
      </dd>
    </div>
  );
}
