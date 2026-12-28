"use client";

import { type MotionValue, motion, useTransform } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Lightbulb,
  PenLine,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";
import { type KeyboardEvent, useRef } from "react";
import { type Scene, ScrollScene } from "@/components/motion/ScrollScene";
import { LEARNING_STAGES } from "@/lib/journey";

const STAGE_ICONS: LucideIcon[] = [Lightbulb, Compass, Layers, PenLine, RefreshCw];
const LAST = LEARNING_STAGES.length - 1;

/** Pinned scene: scrolling walks through the five steps. Unpinned, the steps are a plain list. */
export function LearningJourney() {
  return (
    <section id="learning-path" className="section-anchor learning-journey-premium">
      <div className="learning-journey-premium__scene" aria-hidden>
        <div className="learning-journey-premium__grid" />
        <div className="learning-journey-premium__fade learning-journey-premium__fade--top" />
        <div className="learning-journey-premium__fade learning-journey-premium__fade--bottom" />
      </div>
      <ScrollScene steps={LEARNING_STAGES.length} stage={Stage} />
    </section>
  );
}

function Stage({ step, pinned, progress, goTo }: Scene) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (index: number) => {
    const next = Math.max(0, Math.min(LAST, index));
    goTo(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const next = { ArrowRight: step + 1, ArrowLeft: step - 1, Home: 0, End: LAST }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    go(next);
  };

  return (
    <div className="shell journey">
      <header>
        <p className="learning-journey-premium__eyebrow eyebrow">Learning journey</p>
        <h2 className="learning-journey-premium__title font-display text-h2 font-semibold">
          <span className="learning-journey-premium__title-line">A teaching sequence</span>{" "}
          <span className="learning-journey-premium__title-accent">for exam readiness.</span>
        </h2>
        <p className="learning-journey-premium__lede">
          From the first class to exam day: understanding first, then sources, structure, practice, and review.
        </p>
      </header>

      <div className="journey__tabs" role="tablist" aria-label="Learning journey steps" onKeyDown={onKeyDown}>
        <Rail progress={progress} />
        {LEARNING_STAGES.map((s, i) => (
          <button
            key={s.n}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`journey-tab-${i}`}
            aria-label={s.title}
            aria-selected={step === i}
            aria-controls={`journey-panel-${i}`}
            tabIndex={step === i ? 0 : -1}
            className={`learning-journey-premium__tab${step === i ? " is-active" : ""}${i < step ? " is-complete" : ""}`}
            onClick={() => go(i)}
          >
            <span className="learning-journey-premium__dot" aria-hidden>
              {i < step ? (
                <Check className="learning-journey-premium__dot-icon" strokeWidth={2.5} />
              ) : (
                <span className="learning-journey-premium__dot-num font-mono">{s.n}</span>
              )}
            </span>
            <span className="learning-journey-premium__tab-label">{s.title}</span>
          </button>
        ))}
      </div>

      <div className="learning-journey-premium__card journey__card">
        <div className="journey__steps">
          {LEARNING_STAGES.map((s, i) => {
            const Icon = STAGE_ICONS[i];
            return (
              <div
                key={s.n}
                id={`journey-panel-${i}`}
                role={pinned ? "tabpanel" : undefined}
                aria-labelledby={pinned ? `journey-tab-${i}` : undefined}
                inert={pinned && step !== i}
                className="journey__step"
                data-at={i === step ? "now" : i < step ? "before" : "after"}
              >
                <div>
                  <p className="learning-journey-premium__card-num font-display" aria-hidden>
                    {s.n}
                  </p>
                  <h3 className="learning-journey-premium__card-title font-display">{s.title}</h3>
                  <p className="learning-journey-premium__card-text">{s.body}</p>
                </div>
                <span className="journey__icon" aria-hidden>
                  <Icon strokeWidth={1.4} />
                </span>
              </div>
            );
          })}
          <Ring progress={progress} />
        </div>

        <div className="learning-journey-premium__card-footer journey__footer">
          <p className="learning-journey-premium__progress-readout font-mono">
            {LEARNING_STAGES[step].n} / 0{LEARNING_STAGES.length}
          </p>
          <div className="learning-journey-premium__nav">
            <button
              type="button"
              className="learning-journey-premium__nav-btn"
              aria-label="Previous step"
              disabled={step === 0}
              onClick={() => go(step - 1)}
            >
              <ChevronLeft aria-hidden />
            </button>
            <button
              type="button"
              className="learning-journey-premium__nav-btn"
              aria-label="Next step"
              disabled={step === LAST}
              onClick={() => go(step + 1)}
            >
              <ChevronRight aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Reaches each dot exactly when the scene moves on to that step. */
function Rail({ progress }: { progress: MotionValue<number> }) {
  const scaleX = useTransform(progress, [0, LAST / LEARNING_STAGES.length], [0, 1]);
  return (
    <div className="journey__rail" aria-hidden>
      <motion.div className="journey__rail-fill" style={{ scaleX }} />
    </div>
  );
}

/** Closes around the icon as the five steps complete. */
function Ring({ progress }: { progress: MotionValue<number> }) {
  const offset = useTransform(progress, [0, 1], [0.94, 0]);
  return (
    <svg viewBox="0 0 200 200" className="journey__ring" aria-hidden>
      <circle cx="100" cy="100" r="96" />
      <motion.circle
        cx="100"
        cy="100"
        r="96"
        pathLength={1}
        strokeDasharray="1 2"
        style={{ strokeDashoffset: offset }}
        transform="rotate(-90 100 100)"
      />
    </svg>
  );
}
