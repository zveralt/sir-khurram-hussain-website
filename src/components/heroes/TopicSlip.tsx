"use client";

import { type MouseEvent, useRef, useState } from "react";

/** One topic. A mouse lifts it by hovering; a finger lifts it with one tap and opens it with the next. */
export function TopicSlip({ id, n, title }: { id: string; n: number; title: string }) {
  const [up, setUp] = useState(false);
  const touched = useRef(false);

  function onClick(e: MouseEvent) {
    if (touched.current && !up) {
      e.preventDefault();
      setUp(true);
      return;
    }
    const topic = document.getElementById(`topic-${id}`);
    if (topic instanceof HTMLDetailsElement) {
      topic.open = true;
      topic.querySelector("summary")?.focus({ preventScroll: true });
    }
  }

  return (
    <a
      href={`#topic-${id}`}
      className="topic-slip"
      data-up={up || undefined}
      onPointerDown={(e) => {
        touched.current = e.pointerType !== "mouse";
      }}
      onKeyDown={() => {
        touched.current = false;
      }}
      onClick={onClick}
      onBlur={() => setUp(false)}
    >
      <span className="topic-slip__card">
        <span className="topic-slip__n" aria-hidden>
          {n}
        </span>
        <span className="topic-slip__name">
          <span>{title}</span>
        </span>
      </span>
    </a>
  );
}
