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
            <p className="closing-cta-premium__eyebrow">O Level Islamiyat · 2058</p>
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
              Your first class is free. Come and see how he teaches.
            </p>
            <div className="closing-cta-premium__actions">
              <Link href="/#register" className="closing-cta-premium__btn closing-cta-premium__btn--solid">
                Book free orientation <span aria-hidden>→</span>
              </Link>
              <Link href="/fees" className="closing-cta-premium__btn closing-cta-premium__btn--line">
                Fees &amp; timings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
