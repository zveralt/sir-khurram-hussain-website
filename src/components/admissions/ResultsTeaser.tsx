import Link from "next/link";
import { Award } from "lucide-react";
import { SectionScene } from "@/components/ui/SectionScene";
import { SectionHeader } from "@/components/widgets";
import { hasTestimonials, siteConfig } from "@/lib/site-config";

const t = siteConfig.teaching;

export function ResultsTeaser({ showLink = true }: { showLink?: boolean }) {
  const quotes = siteConfig.testimonials.slice(0, 2);
  return (
    <section id="results" className="section-anchor section-premium results-teaser">
      <SectionScene />
      <div className="shell section-premium__shell">
        <div className="results-teaser__layout">
          <div>
            <SectionHeader eyebrow="Track record" title="Built for" titleLine2="A* answers." lede={t.resultsSummary} />
            {showLink ? (
              <Link href="/results" className="btn btn-ghost mt-8">
                See results <span className="arrow">→</span>
              </Link>
            ) : null}
          </div>
          <div className="results-teaser__panel">
            <span className="results-teaser__icon" aria-hidden>
              <Award />
            </span>
            <p className="results-teaser__big font-display">
              {t.aStarCount ? `${t.aStarCount}+` : `${t.yearsTeaching}`}
            </p>
            <p className="results-teaser__caption">
              {t.aStarCount ? "A* grades in O Level Islamiyat" : "years of A* and distinction students"}
            </p>
            {t.schoolsTaught.length ? (
              <p className="results-teaser__schools">Has taught at {t.schoolsTaught.join(" · ")}</p>
            ) : null}
          </div>
        </div>
        {hasTestimonials() ? (
          <ul className="results-teaser__quotes">
            {quotes.map((q) => (
              <li key={q.quote}>
                <blockquote>“{q.quote}”</blockquote>
                <p>
                  {q.attribution}
                  {q.source ? ` · ${q.source}` : ""}
                </p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
