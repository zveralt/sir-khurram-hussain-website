import Link from "next/link";
import { ADMISSIONS_FAQ } from "@/lib/faq";
import { SectionHeader } from "@/components/widgets";
import { buildWaLink } from "@/lib/admissions";

export function HomeFaq({ limit, showAllLink = true }: { limit?: number; showAllLink?: boolean }) {
  const items = limit ? ADMISSIONS_FAQ.slice(0, limit) : ADMISSIONS_FAQ;
  const wa = buildWaLink("question");

  return (
    <section id="faq" className="section-anchor home-faq">
      <div className="shell">
        <div className="home-faq__layout">
          <div>
            <SectionHeader eyebrow="Questions parents ask" title="Good to" titleLine2="know." />
            <div className="home-faq__cta">
              {wa ? (
                <a href={wa} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                  Ask on WhatsApp
                </a>
              ) : null}
              {showAllLink ? (
                <Link href="/faq" className="home-faq__all">
                  All questions <span aria-hidden>→</span>
                </Link>
              ) : null}
            </div>
          </div>
          <div className="home-faq__list">
            {items.map((item, i) => (
              <details key={item.id} className="home-faq__item" open={i === 0}>
                <summary className="home-faq__q font-display">
                  {item.q}
                  <span className="home-faq__icon" aria-hidden />
                </summary>
                <p className="home-faq__a">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
