"use client";

import { animate, scroll, useReducedMotion } from "framer-motion";
import { type ReactNode, useEffect, useRef } from "react";

/**
 * Moves its children a little slower than the page. Hero images only.
 * `shift` is how many pixels they fall behind by the time the hero has gone.
 * Animating one whole `transform` lets the browser tie it to the scroll by itself,
 * with no script running while the page moves.
 */
export function Depth({
  children,
  shift,
  className,
  layerClassName,
}: {
  children: ReactNode;
  shift: number;
  className?: string;
  layerClassName?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!box.current || !layer.current || reduced) return;
    const move = animate(
      layer.current,
      { transform: ["translate3d(0, 0px, 0)", `translate3d(0, ${shift}px, 0)`] },
      { ease: "linear" },
    );
    const stop = scroll(move, { target: box.current, offset: ["start start", "end start"] });
    return () => {
      stop();
      move.cancel();
    };
  }, [reduced, shift]);

  return (
    <div ref={box} className={className}>
      <div ref={layer} className={layerClassName}>
        {children}
      </div>
    </div>
  );
}
