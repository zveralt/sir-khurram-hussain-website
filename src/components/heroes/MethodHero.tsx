import { Caveat } from "next/font/google";
import type { CSSProperties } from "react";
import { HeroText, HeroTitle } from "@/components/heroes/HeroCopy";
import { BookButton } from "@/components/page/BookButton";

const hand = Caveat({ subsets: ["latin"], weight: ["500"], variable: "--font-hand", display: "swap" });

/** The four steps, in the order the answer is built. */
const STEPS = ["Concept", "Source", "Structure", "Practice"];

const at = (step: number) => ({ "--at": step }) as CSSProperties;

/**
 * Split. The right half of the window is lined paper where one exam answer builds itself.
 * The question and the wording come from the example in Answer Studio (lib/answerStudio.ts).
 */
export function MethodHero() {
  return (
    <header className={`hero-method ${hand.variable}`}>
      <div className="hero-method__copy">
        <HeroTitle title="Understand it first." accent="Then write it." />
        <HeroText lede="Every topic moves through the same four steps, so a student always knows where they are and what comes next.">
          <BookButton />
        </HeroText>
      </div>
      <div className="answer-sheet">
        <ol className="answer-sheet__steps" aria-label="The four steps">
          {STEPS.map((s, i) => (
            <li key={s} style={at(i)}>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <figure className="answer-sheet__page">
          <figcaption>Explain why the Qur’an is important in the lives of Muslims.</figcaption>
          <svg className="answer-sheet__clock" viewBox="0 0 64 64" style={at(3)} aria-hidden>
            <circle cx="32" cy="32" r="28" />
            <circle cx="32" cy="32" r="28" pathLength={1} className="answer-sheet__ring" />
            <path d="M32 32V13" className="answer-sheet__hand" />
            <circle cx="32" cy="32" r="2" />
          </svg>
          <div className="answer-sheet__text">
            <p data-part="Claim">
              The Qur’an matters to Muslims because it is{" "}
              <span className="answer-sheet__idea">
                divine guidance.
                <svg viewBox="0 0 200 12" preserveAspectRatio="none" style={at(0)} aria-hidden>
                  <path d="M3 8C46 3 92 4 128 6S178 8 197 4" pathLength={1} />
                </svg>
              </span>
            </p>
            <p data-part="Evidence" className="answer-sheet__source" style={at(1)}>
              <span>It is regarded as the final revealed book.</span>
            </p>
            <p data-part="Explain">Daily prayer and legal reasoning are organised around it.</p>
            <p data-part="Close">This shows why it shapes worship, ethics and community life.</p>
          </div>
        </figure>
      </div>
    </header>
  );
}
