"use client";

import { type MotionValue, useMotionValue } from "framer-motion";
import { type CSSProperties, type ComponentType, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { scrollNear } from "@/components/motion/scrollNear";

/** Keep in step with the @media rule for .scroll-scene in styles/motion.css. */
const PINS = "(prefers-reduced-motion: no-preference) and (min-height: 640px)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(PINS);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export type Scene = {
  step: number;
  /** False with reduced motion or on a very short screen. Then every step must show at once. */
  pinned: boolean;
  progress: MotionValue<number>;
  goTo: (step: number) => void;
};

/**
 * A section that holds still while its content changes with the scroll. One per page at most.
 * Every step stays in the page, so a fast scroll can never land on an empty scene.
 */
export function ScrollScene({
  steps,
  className = "",
  stage: Stage,
}: {
  steps: number;
  className?: string;
  /** Draws the scene from the current step. */
  stage: ComponentType<Scene>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const pinned = useSyncExternalStore(subscribe, () => window.matchMedia(PINS).matches, () => false);
  const progress = useMotionValue(0);

  useEffect(() => {
    if (!ref.current || !pinned) return;
    return scrollNear(ref.current, ["start start", "end end"], (p) => {
      progress.set(p);
      setStep(Math.min(steps - 1, Math.floor(p * steps)));
    });
  }, [pinned, progress, steps]);

  const goTo = useCallback(
    (next: number) => {
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const travel = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (travel * (next + 0.5)) / steps, behavior: "smooth" });
    },
    [steps],
  );

  return (
    <div ref={ref} className={`scroll-scene ${className}`.trim()} style={{ "--steps": steps } as CSSProperties}>
      <div className="scroll-scene__pin">
        <Stage step={step} pinned={pinned} progress={progress} goTo={goTo} />
      </div>
    </div>
  );
}
