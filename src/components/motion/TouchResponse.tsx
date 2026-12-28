"use client";

import { useEffect } from "react";

const CARD = ".widget-glass-card";
/** Things people work in should hold still. They get the light but never tilt. */
const STILL = "input, textarea, select, details, table, [role='tablist']";
const MAX_TILT = 2.5;
const MAX_TILT_WIDTH = 480;

/** One listener for the whole site: cards and buttons light up under a mouse, small cards tilt. */
export function TouchResponse() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let card: HTMLElement | null = null;
    let tilts = false;
    let raf = 0;
    let last: PointerEvent | null = null;

    const rest = (el: HTMLElement) => {
      el.removeAttribute("data-lit");
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    };

    const light = (el: HTMLElement, r: DOMRect, e: PointerEvent) => {
      el.style.setProperty("--lx", `${(e.clientX - r.left).toFixed(1)}px`);
      el.style.setProperty("--ly", `${(e.clientY - r.top).toFixed(1)}px`);
    };

    const apply = () => {
      raf = 0;
      const e = last;
      if (!e || !(e.target instanceof Element)) return;

      const btn = e.target.closest<HTMLElement>(".btn");
      if (btn) light(btn, btn.getBoundingClientRect(), e);

      const next = e.target.closest<HTMLElement>(CARD);
      if (next !== card) {
        if (card) rest(card);
        card = next;
        tilts = Boolean(card && card.offsetWidth <= MAX_TILT_WIDTH && !card.querySelector(STILL));
      }
      if (!card) return;
      const r = card.getBoundingClientRect();
      light(card, r, e);
      card.setAttribute("data-lit", "");
      if (!tilts) return;
      card.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${((0.5 - (e.clientY - r.top) / r.height) * 2 * MAX_TILT).toFixed(2)}deg`);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      last = null;
      if (card) rest(card);
      card = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      onLeave();
    };
  }, []);

  return null;
}
