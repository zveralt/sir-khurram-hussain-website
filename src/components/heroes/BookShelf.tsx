"use client";

import Image from "next/image";
import { type CSSProperties, type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { LIBRARY_TITLES, type LibraryTitle } from "@/lib/library";
import { SYLLABUS_NODES } from "@/lib/syllabus";

const COVER: Record<LibraryTitle["series"], [string, string]> = {
  "Qur'an": ["#1c5fe0", "#0a2a78"],
  Seerah: ["#1f6bb5", "#0c3464"],
  Hadith: ["#4a63d8", "#1a2673"],
  History: ["#386a99", "#12324f"],
  "Faith & Practice": ["#0a64b8", "#063066"],
  Examination: ["#33507f", "#0a1a38"],
};

const clean = (title: string) => title.replace(" — ", ": ");

/** Thirteen books on one shelf. They part around the cursor, the focused book, or the middle of the screen on a phone. */
export function BookShelf({ children }: { children: ReactNode }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [focus, setFocus] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const frame = useRef(0);
  const book = picked === null ? null : LIBRARY_TITLES[picked];
  const topic = book ? SYLLABUS_NODES.find((n) => n.companions.includes(book.title)) : undefined;

  /** Turns every book by how far it stands from `x`. Null puts the shelf back at rest. */
  function part(x: number | null) {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const ul = list.current;
      if (!ul) return;
      const items = Array.from(ul.children) as HTMLElement[];
      const left = ul.getBoundingClientRect().left - ul.scrollLeft;
      for (const li of items) {
        if (x === null) {
          li.style.cssText = li.dataset.rest ?? "";
          continue;
        }
        const d = (left + li.offsetLeft + li.offsetWidth / 2 - x) / li.offsetWidth;
        const near = Math.exp(-(d * d) / 1.6);
        const push = Math.tanh(d * 1.4) * Math.exp(-Math.abs(d) / 3.5);
        li.style.setProperty("--turn", (56 - 42 * near).toFixed(1));
        li.style.setProperty("--push", push.toFixed(3));
        li.style.setProperty("--near", near.toFixed(3));
      }
    });
  }

  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const swipes = () => ul.scrollWidth > ul.clientWidth + 4;
    const middle = () => {
      const r = ul.getBoundingClientRect();
      if (swipes()) part(r.left + r.width / 2);
    };
    // Start one book in, so there is a neighbour on both sides and it is clear the shelf moves.
    if (swipes()) ul.scrollLeft = (ul.children[1] as HTMLElement).offsetWidth;
    middle();
    ul.addEventListener("scroll", middle, { passive: true });
    window.addEventListener("resize", middle);
    return () => {
      cancelAnimationFrame(frame.current);
      ul.removeEventListener("scroll", middle);
      window.removeEventListener("resize", middle);
    };
  }, []);

  function onKeyDown(e: KeyboardEvent) {
    const last = LIBRARY_TITLES.length - 1;
    const to = { ArrowRight: focus + 1, ArrowLeft: focus - 1, Home: 0, End: last }[e.key];
    if (e.key === "Escape") setPicked(null);
    if (to === undefined) return;
    e.preventDefault();
    const next = Math.min(last, Math.max(0, to));
    list.current?.querySelectorAll<HTMLElement>("button")[next]?.focus();
  }

  return (
    <>
      <ul
        ref={list}
        className="shelf3d"
        aria-label="Thirteen companion books. Use the arrow keys to move along the shelf."
        onPointerMove={(e) => e.pointerType === "mouse" && part(e.clientX)}
        onPointerLeave={(e) => e.pointerType === "mouse" && part(null)}
        onKeyDown={onKeyDown}
      >
        {LIBRARY_TITLES.map((b, i) => {
          const [a, z] = COVER[b.series];
          return (
            <li key={b.no} style={{ "--i": i } as CSSProperties} data-rest={`--i:${i}`}>
              <button
                type="button"
                className="book3d"
                style={{ "--a": a, "--z": z } as CSSProperties}
                tabIndex={i === focus ? 0 : -1}
                aria-pressed={picked === i}
                aria-label={`Book ${b.no}: ${clean(b.title)}`}
                onFocus={(e) => {
                  setFocus(i);
                  const li = e.currentTarget.parentElement!;
                  const ul = list.current!;
                  if (ul.scrollWidth > ul.clientWidth + 4) {
                    ul.scrollTo({ left: li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2, behavior: "smooth" });
                  } else if (e.currentTarget.matches(":focus-visible")) {
                    const r = li.getBoundingClientRect();
                    part(r.left + r.width / 2);
                  }
                }}
                onClick={() => setPicked(picked === i ? null : i)}
              >
                <span className="book3d__body">
                  <span className="book3d__spine">
                    <b>{b.no}</b>
                  </span>
                  <span className="book3d__top" />
                  <span className="book3d__cover">
                    {b.cover ? (
                      <Image src={b.cover} alt="" fill sizes="240px" />
                    ) : (
                      <>
                        <span className="book3d__title">{clean(b.title)}</span>
                        <span className="book3d__no">{b.no}</span>
                      </>
                    )}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="shelf3d__board" aria-hidden />
      <div className="hero-shelf__under">
        <div>{children}</div>
        <div className="hero-shelf__topic" aria-live="polite">
          {book ? (
            <div key={book.no}>
              <h2>{topic ? topic.title : "Exam preparation"}</h2>
              <p>
                <strong>{clean(book.title)}</strong>
                {topic ? `. Paper ${topic.paper}. ${topic.intro}` : "."}
              </p>
              <button type="button" className="pg-link" onClick={() => setPicked(null)}>
                Put it back
              </button>
            </div>
          ) : (
            <p className="hero-shelf__hint">Pick a book to pull it out and see its topic.</p>
          )}
        </div>
      </div>
    </>
  );
}
