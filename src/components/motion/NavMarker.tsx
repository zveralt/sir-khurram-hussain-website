"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type RefObject, useEffect, useState } from "react";
import { EASE, REVEAL } from "@/components/motion/tokens";

/** The line under the active link. It slides to the next link when the page changes. */
export function NavMarker({ nav, pathname }: { nav: RefObject<HTMLElement | null>; pathname: string }) {
  const reduced = useReducedMotion();
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);

  useEffect(() => {
    const el = nav.current;
    if (!el) return;
    const measure = () => {
      const link = el.querySelector<HTMLElement>(`a[href="${pathname}"]`);
      setBox(link ? { x: link.offsetLeft, w: link.offsetWidth } : null);
    };
    // Observing fires once straight away, which gives the first measurement.
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    for (const link of el.querySelectorAll("a")) ro.observe(link);
    return () => ro.disconnect();
  }, [nav, pathname]);

  if (!box) return null;
  return (
    <motion.span
      aria-hidden
      className="site-header__marker"
      initial={reduced ? false : { x: box.x, scaleX: 0 }}
      animate={{ x: box.x, scaleX: box.w / 100 }}
      transition={{ duration: reduced ? 0 : REVEAL * 0.8, ease: EASE }}
    />
  );
}
