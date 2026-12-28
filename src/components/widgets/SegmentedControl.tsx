"use client";

import { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import { useEdgeFade } from "@/hooks/useEdgeFade";

export type SegmentedOption<T extends string> = { value: T; label: string };

/**
 * Accessible single-select control with sliding pill indicator.
 * When the options are wider than the screen the row scrolls, and the edge fades to show there is more.
 * Props: `options`, `value`, `onChange`, `ariaLabel`.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (v: T) => void;
  ariaLabel: string;
}) {
  const groupId = useId();
  const scrollRef = useRef<HTMLDivElement>(null);
  useEdgeFade(scrollRef);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [indicator, setIndicator] = useState({ width: 0, left: 0 });

  const positionIndicator = useCallback(() => {
    const idx = options.findIndex((o) => o.value === value);
    const btn = btnRefs.current[idx];
    const parent = btn?.parentElement;
    if (!btn || !parent) return;
    const parentRect = parent.getBoundingClientRect();
    const rect = btn.getBoundingClientRect();
    setIndicator({ width: rect.width, left: rect.left - parentRect.left });
  }, [options, value]);

  useLayoutEffect(() => {
    positionIndicator();
    window.addEventListener("resize", positionIndicator);
    return () => window.removeEventListener("resize", positionIndicator);
  }, [positionIndicator]);

  const choose = (opt: T, i: number) => {
    onChange(opt);
    const row = scrollRef.current;
    const btn = btnRefs.current[i];
    if (!row || !btn || row.scrollWidth <= row.clientWidth) return;
    const offset = btn.getBoundingClientRect().left - row.getBoundingClientRect().left;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({
      left: row.scrollLeft + offset - (row.clientWidth - btn.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div ref={scrollRef} className="widget-segmented-scroll edge-fade">
      <div role="radiogroup" aria-label={ariaLabel} className="widget-segmented" id={groupId}>
        <span
          className="widget-segmented__indicator"
          aria-hidden
          style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
        />
        {options.map((opt, i) => (
          <button
            key={opt.value}
            type="button"
            role="radio"
            ref={(el) => {
              btnRefs.current[i] = el;
            }}
            aria-checked={value === opt.value}
            className="widget-segmented__btn"
            onClick={() => choose(opt.value, i)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
