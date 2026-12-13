"use client";

import Link from "next/link";
import { useSectionInView } from "@/hooks/useSectionInView";

export function ClosingCtaSection() {
  const { sectionRef, inView } = useSectionInView();

  return (
    <section
      ref={sectionRef}
      className={`section-anchor closing-cta-premium${inView ? " section-premium--inview" : ""}`}
      aria-labelledby="closing-cta-heading"
    >
      <div className="shell">
        <div className="closing-cta-premium__band" data-premium-reveal>
          <div className="closing-cta-premium__copy">
            <p className="closing-cta-premium__eyebrow">Academic Studio</p>
            <h2 id="closing-cta-heading" className="closing-cta-premium__title font-display">
              Clarity first.
              <span className="closing-cta-premium__title-line">
                {" "}
                Confidence through <em>understanding.</em>
              </span>
            </h2>
          </div>
          <div className="closing-cta-premium__aside">
            <p className="closing-cta-premium__lede">
              Explore the catalogue, or start with a question.
            </p>
            <div className="closing-cta-premium__actions">
              <Link href="/store" className="closing-cta-premium__btn closing-cta-premium__btn--solid">
                Explore the catalogue <span aria-hidden>↗</span>
              </Link>
              <Link href="/contact" className="closing-cta-premium__btn closing-cta-premium__btn--line">
                Make an enquiry
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
