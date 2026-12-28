"use client";

import { useEffect } from "react";

/**
 * Fixed background grid with a glow that follows the mouse. CSS-masked, no canvas.
 * The glow layers stay hidden until `data-cursor-glow` is set on <html>, and only a real mouse sets it.
 */
export function AmbientGrid() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    let shown = false;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      root.style.setProperty("--mouse-x", `${cx}px`);
      root.style.setProperty("--mouse-y", `${cy}px`);
      raf = Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        // Browsers also send a move with no movement when the page shifts under a still mouse.
        if (!e.movementX && !e.movementY) return;
        shown = true;
        cx = tx;
        cy = ty;
        root.dataset.cursorGlow = "";
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // Laptops with a touch screen: a tap puts the glow away until the mouse moves again.
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      shown = false;
      delete root.dataset.cursorGlow;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      cancelAnimationFrame(raf);
      delete root.dataset.cursorGlow;
    };
  }, []);

  return (
    <div aria-hidden className="adaptive-grid pointer-events-none fixed inset-0 z-0 motion-reduce:opacity-90">
      <div className="absolute inset-0 studio-grid-base" />
      <div className="absolute inset-0 studio-grid-cursor" />
      <div className="adaptive-grid__glow absolute inset-0" />
    </div>
  );
}
