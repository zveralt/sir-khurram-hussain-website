import { Timer } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { GhostLink } from "@/components/page/BookButton";
import { PageBody } from "@/components/page/PageBody";
import { PageHero } from "@/components/page/PageHero";
import { PracticeTimer } from "@/components/page/PracticeTimer";
import { Section } from "@/components/page/Section";
import { CambridgeDocs } from "@/components/page/blocks";
import { ANSWER_STAGES } from "@/lib/answerStudio";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Islamiyat 2058 exam practice",
  description:
    "Practise O Level Islamiyat (2058) under exam timing: a free exam timer, how each paper is laid out, and official Cambridge documents.",
  path: "/past-papers",
});

export default function PastPapersPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow="Exam practice"
        title="Practise like"
        accent="it’s exam day."
        lede="Ninety minutes, one paper, no notes. Set the clock, write, then check your answer against the mark scheme."
        actions={<GhostLink href="#timer">Open the timer</GhostLink>}
        emblem={{ icon: Timer, points: 18 }}
      />
      <PageBody stripSecondary={{ href: "/library", label: "Study library" }}>
        <Section id="timer" eyebrow="Exam timer" title="Ninety minutes." accent="Make them count.">
          <PracticeTimer />
        </Section>
        <Section
          id="papers"
          alt
          eyebrow="The papers"
          title="Know the paper"
          accent="before you sit it."
          lede="Both papers are compulsory, and each carries half the marks."
        >
          <div className="pg-papers">
            {[
              { n: "1", body: "Passages from the Qur’an, its history, the life of the Prophet (PBUH), and the first Muslim community." },
              { n: "2", body: "Hadith and its history, the Rightly Guided Caliphs, the Articles of Faith and the Pillars of Islam." },
            ].map((p) => (
              <article key={p.n} className="widget-glass-card pg-paper" data-reveal>
                <div className="pg-paper__head" style={{ borderBottom: 0 }}>
                  <span aria-hidden>{p.n}</span>
                  <h3>Paper {p.n}</h3>
                  <p>{p.body}</p>
                  <div className="pg-paper__meta">
                    <div>
                      <strong>1h 30m</strong>
                      <span>to write</span>
                    </div>
                    <div>
                      <strong>50</strong>
                      <span>marks</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>
        <Section
          id="answer"
          eyebrow="Building an answer"
          title="Five moves,"
          accent="every question."
          aside={<GhostLink href="/how-he-teaches#answer-studio">See one built</GhostLink>}
        >
          <ol className="pg-guide">
            {ANSWER_STAGES.map((s) => (
              <li key={s.id} data-reveal>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </Section>
        <Section
          id="documents"
          alt
          eyebrow="From Cambridge"
          title="Go to"
          accent="the source."
          lede="The official syllabus tells you exactly what can be asked."
        >
          <CambridgeDocs />
        </Section>
      </PageBody>
    </MarketingShell>
  );
}
