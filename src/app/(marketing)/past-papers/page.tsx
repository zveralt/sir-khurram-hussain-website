import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { ExamTimer } from "@/components/admissions/ExamTimer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Islamiyat 2058 exam practice",
  description:
    "Practise O Level Islamiyat (2058) under exam timing: official Cambridge documents, a free exam timer, and the companion books by topic.",
};

export default function PastPapersPage() {
  return (
    <MarketingShell>
      <PageHeader
        eyebrow="Exam practice"
        title={
          <>
            Practise like <span className="text-accent-hot">it’s exam day.</span>
          </>
        }
        lede="Time yourself on a real paper, then check your answer against the mark scheme."
      />
      <section className="shell pb-20 lg:pb-28">
        <div className="papers-page__grid">
          <div className="papers-page__card">
            <p className="widget-section-header__eyebrow">Exam timer</p>
            <h2 className="papers-page__title font-display">Set the clock, then write.</h2>
            <ExamTimer />
          </div>
          <div className="papers-page__card">
            <p className="widget-section-header__eyebrow">Official Cambridge documents</p>
            <h2 className="papers-page__title font-display">Syllabus &amp; papers</h2>
            <ul className="papers-page__docs">
              {siteConfig.cambridgeDocuments.map((d) => (
                <li key={d.url}>
                  <a href={d.url} target="_blank" rel="noopener noreferrer">
                    <span>
                      <strong>{d.title}</strong>
                      <small>{d.note}</small>
                    </span>
                    <ExternalLink aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <p className="papers-page__note">
              Past papers and mark schemes are published by Cambridge International. Sir Khurram’s classes build in
              regular written practice under time.
            </p>
            <Link href="/library" className="btn btn-ghost mt-6">
              Companion books by topic <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
