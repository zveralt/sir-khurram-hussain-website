import type { CSSProperties } from "react";
import { Draw } from "@/components/motion/Draw";
import { TIMES_OF_YOUTH_QUOTE, TIMES_OF_YOUTH_URL } from "@/lib/teacher";

const WORDS = `“${TIMES_OF_YOUTH_QUOTE}”`.split(" ");

/** His quote, alone on the screen. The words light up as you scroll, and stop when you stop. */
export function HisWords() {
  return (
    <section id="his-words" className="section-anchor surface-dark story-words">
      <figure className="shell">
        <Draw from={0.78} to={0.5}>
          <blockquote cite={TIMES_OF_YOUTH_URL} style={{ "--n": WORDS.length } as CSSProperties}>
            <p>
              {WORDS.map((w, i) => (
                <span key={i} style={{ "--i": i } as CSSProperties}>
                  {w}{" "}
                </span>
              ))}
            </p>
          </blockquote>
        </Draw>
        <figcaption>
          Sir Khurram Hussain in{" "}
          <a href={TIMES_OF_YOUTH_URL} className="link-u" target="_blank" rel="noopener noreferrer">
            Times of Youth
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
