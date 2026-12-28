"use client";

import { useReducedMotion } from "framer-motion";
import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";
import { scrollNear } from "@/components/motion/scrollNear";

type Props = {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Where drawing starts and ends on the screen. 0 is the top, 1 the bottom. */
  from?: number;
  to?: number;
  /** Which edge of the box the end point follows. */
  end?: "center" | "end";
};

/**
 * Line drawing tied to the scroll position: stop scrolling and the line stops.
 * It writes --p (0 to 1) on its box. Strokes with the `ink` class, and anything else
 * styled from --p, follow it. Without JavaScript, or with reduced motion, all is drawn.
 */
export function Draw({ children, className, style, from = 0.95, to = 0.55, end = "center" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const write = (p: number) => el.style.setProperty("--p", p.toFixed(3));

    const stop = scrollNear(el, [`start ${from}`, `${end} ${to}`], write);
    return () => {
      stop();
      el.style.removeProperty("--p");
    };
  }, [reduced, from, to, end]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
