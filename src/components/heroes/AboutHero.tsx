import type { CSSProperties } from "react";
import Image from "next/image";
import { HeadlineReveal } from "@/components/motion/HeadlineReveal";
import { Draw } from "@/components/motion/Draw";
import { BookButton, GhostLink } from "@/components/page/BookButton";
import { portraits } from "@/lib/media";
import { TIMES_OF_YOUTH_URL } from "@/lib/teacher";

const QUOTE = ["To me, education is", "not just about studying", "and exams. Education", "is an art."];

/** Editorial. The portrait stays put and runs off the screen while his name, then his words, scroll up behind him. */
export function AboutHero() {
  return (
    <header className="hero-about">
      <div className="hero-about__track">
        <div className="hero-about__portrait">
          <Image src={portraits.formal} alt="Sir Khurram Hussain" fill sizes="(max-width: 899px) 130vw, 900px" priority />
        </div>
      </div>
      <div className="hero-about__name">
        <h1>
          <HeadlineReveal lines={[{ text: "Sir", className: "hero-about__sir" }, { text: "Khurram" }, { text: "Hussain" }]} />
        </h1>
        <div className="hero-about__copy">
          <p>Teacher first. More than ten years of O Level Islamiyat, always starting with understanding.</p>
          <div className="pg-hero__actions">
            <BookButton />
            <GhostLink href="/how-he-teaches">How he teaches</GhostLink>
          </div>
        </div>
      </div>
      <Draw className="hero-about__quote" from={0.9} to={0.75} end="end">
        <figure>
          <blockquote cite={TIMES_OF_YOUTH_URL}>
            <p>
              {QUOTE.map((line, i) => (
                <span key={line} style={{ "--a": i * 0.2, "--b": i * 0.2 + 0.4 } as CSSProperties}>
                  {i === 0 ? "“" : ""}
                  {line}
                  {i === QUOTE.length - 1 ? "”" : " "}
                </span>
              ))}
            </p>
          </blockquote>
          <figcaption>
            From his interview with{" "}
            <a className="link-u" href={TIMES_OF_YOUTH_URL} target="_blank" rel="noopener noreferrer">
              Times of Youth
            </a>
          </figcaption>
        </figure>
      </Draw>
    </header>
  );
}
