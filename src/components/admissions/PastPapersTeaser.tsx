import Link from "next/link";
import { FileText, Timer } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function PastPapersTeaser() {
  return (
    <section aria-labelledby="papers-teaser-title" className="section-anchor papers-teaser">
      <div className="shell">
        <div className="papers-teaser__band">
          <div className="papers-teaser__copy">
            <p className="widget-section-header__eyebrow">Free for every student</p>
            <h2 id="papers-teaser-title" className="papers-teaser__title font-display">
              Practise the real exam.
            </h2>
            <p className="papers-teaser__body">
              Official Cambridge {siteConfig.teaching.syllabusCode} documents, an exam timer that runs like the real
              paper, and the companion books listed by topic.
            </p>
          </div>
          <div className="papers-teaser__actions">
            <Link href="/past-papers" className="papers-teaser__link">
              <Timer aria-hidden /> Exam practice &amp; timer <span aria-hidden>→</span>
            </Link>
            <Link href="/library" className="papers-teaser__link">
              <FileText aria-hidden /> Study library <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
