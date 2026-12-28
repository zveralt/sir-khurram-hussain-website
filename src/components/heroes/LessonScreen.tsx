"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";

/** A drawing of the lesson layout, not a recording. One short passage gets marked, and each mark leaves a note. */
export function LessonScreen() {
  const [play, setPlay] = useState(0);
  return (
    <div className="laptop">
      <div key={play} className="laptop__screen">
        <p className="laptop__topic" data-n="1">
          History &amp; importance of the Qur’an
        </p>
        <div className="laptop__lesson" data-n="2">
          <p>
            Because the Qur’an is treated as{" "}
            <mark className="mark-line" data-step="1">
              divine guidance
            </mark>
            , it{" "}
            <mark className="mark-fill" data-step="2">
              shapes
            </mark>{" "}
            <mark className="mark-line" data-step="3">
              worship, ethics and community life
            </mark>
            .
          </p>
          <button type="button" onClick={() => setPlay(play + 1)}>
            <RotateCcw aria-hidden /> Explain it again
          </button>
        </div>
        <div className="laptop__notes" data-n="3">
          <p>Notes</p>
          <ul>
            <li data-step="1">
              <b>The idea.</b> It is guidance.
            </li>
            <li data-step="2">
              <b>The link.</b> Guidance changes how people live.
            </li>
            <li data-step="3">
              <b>The proof.</b> Three parts of life it shapes.
            </li>
          </ul>
        </div>
      </div>
      <div className="laptop__base" aria-hidden />
    </div>
  );
}
