import { BookOpen, CalendarCheck, FileText, GraduationCap, Library, PenLine, Timer } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { BookButton, GhostLink } from "@/components/page/BookButton";
import { CardGrid } from "@/components/page/CardGrid";
import { PageBody } from "@/components/page/PageBody";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { FactBar, FaqSection } from "@/components/page/blocks";
import { networksLabel, scheduleLabel } from "@/lib/admissions";
import { COURSE_FAQ } from "@/lib/faq";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";
import { siteName, siteUrl } from "@/lib/site";
import { SYLLABUS_NODES } from "@/lib/syllabus";

const t = siteConfig.teaching;
const PATH = "/courses/o-level-islamiyat-2058";
const SYLLABUS_PDF = "https://www.cambridgeinternational.org/Images/697279-2026-2027-syllabus.pdf";

export const metadata = pageMeta({
  title: "O Level Islamiyat 2058 classes",
  description: `Cambridge O Level Islamiyat (2058) with Sir Khurram Hussain at ${networksLabel()} campuses in Karachi and online. ${scheduleLabel()}. First class free.`,
  path: PATH,
});

const PAPERS = [
  {
    n: "1" as const,
    body: "The Qur’an, the life of the Prophet (PBUH), and the first Muslim community.",
  },
  {
    n: "2" as const,
    body: "Hadith, the Rightly Guided Caliphs, the Articles of Faith and the Pillars.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Cambridge O Level Islamiyat (2058)",
  description: "Both papers of Cambridge O Level Islamiyat, on campus in Karachi or live online.",
  url: `${siteUrl}${PATH}`,
  provider: { "@type": "Person", name: siteName, url: siteUrl },
};

export default function IslamiyatCoursePage() {
  return (
    <MarketingShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="The course"
        title="O Level Islamiyat."
        accent="Taught properly."
        lede="The full Cambridge 2058 syllabus with Sir Khurram Hussain, on campus in Karachi or live online. Your first class is free."
        actions={
          <>
            <BookButton />
            <GhostLink href="/fees">Timings &amp; fees</GhostLink>
          </>
        }
        facts={["Two papers", "Nine topics", "Every weekend"]}
        emblem={{ icon: BookOpen, points: 9 }}
      />
      <PageBody>
        <Section
          id="glance"
          eyebrow="At a glance"
          title="Everything you need"
          accent="before you decide."
        >
          <FactBar />
        </Section>

        <Section
          id="exam"
          alt
          eyebrow="The exam"
          title="Two papers."
          accent="Nine topics."
          lede="Every student sits both papers. Open a topic to see what it asks of you."
        >
          <div className="pg-papers">
            {PAPERS.map((p) => (
              <article key={p.n} className="widget-glass-card pg-paper" data-reveal>
                <div className="pg-paper__head">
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
                {SYLLABUS_NODES.filter((n) => n.paper === p.n).map((n) => (
                  <details key={n.id} className="pg-topic">
                    <summary>
                      <span>{Number(n.n)}</span>
                      {n.title}
                      <span className="pg-faq__icon" aria-hidden />
                    </summary>
                    <div className="pg-topic__body">
                      {n.intro}
                      <span>Companion: {n.companions.map((c) => c.replace(" — ", ": ")).join(", ")}</span>
                    </div>
                  </details>
                ))}
              </article>
            ))}
          </div>
          <div className="widget-glass-card pg-marks" data-reveal>
            <h3>Where the marks come from</h3>
            <div className="pg-marks__bar" aria-hidden>
              <span />
              <span />
            </div>
            <div className="pg-marks__legend">
              <div>
                <strong>68%</strong>
                <p>Knowing the facts, choosing the right ones, and presenting them clearly.</p>
              </div>
              <div>
                <strong>32%</strong>
                <p>Explaining why they matter in Islam and in Muslims’ lives.</p>
              </div>
            </div>
          </div>
          <p className="pg-source">
            Paper details from the{" "}
            <a href={SYLLABUS_PDF} target="_blank" rel="noopener noreferrer">
              Cambridge 2058 syllabus for 2026 and 2027
            </a>
            .
          </p>
        </Section>

        <Section
          id="week"
          eyebrow="A week in class"
          title="Weekends in class."
          accent="Weekdays to write."
          lede="Classes stay clear of school days, with time in between to practise."
        >
          <div className="pg-week">
            <div className="pg-day" data-reveal>
              <h3>Monday to Thursday</h3>
              <p>Revise the topic and finish the week’s written practice.</p>
            </div>
            <div className="pg-day pg-day--extra" data-reveal>
              <h3>Friday</h3>
              <p>Extra classes.</p>
            </div>
            <div className="pg-day pg-day--on" data-reveal>
              <h3>Saturday</h3>
              <p>Class day: concept, source, then answer.</p>
            </div>
            <div className="pg-day pg-day--on" data-reveal>
              <h3>Sunday</h3>
              <p>Class day at every campus and online.</p>
            </div>
          </div>
        </Section>

        <Section
          id="what-you-get"
          alt
          eyebrow="What you get"
          title="One teacher,"
          accent="the whole way through."
        >
          <CardGrid
            items={[
              { icon: GraduationCap, title: "A free first class", body: "Sit in on an orientation class, see how he teaches, then decide." },
              { icon: FileText, title: "Both papers covered", body: "The nine topics of the 2058 syllabus, taught in order." },
              { icon: PenLine, title: "Weekly written work", body: "Regular practice turns what you know into clear answers." },
              { icon: Timer, title: "Timed answers", body: "Exam timing comes after understanding, and stays until exam day." },
              { icon: Library, title: "Companion books", body: "Thirteen SKH titles matched to the topics you study.", href: "/library", linkLabel: "See the library" },
              { icon: CalendarCheck, title: "Campus or online", body: `Every ${networksLabel()} campus, or live on ${t.online.platform}.`, href: "/online-classes", linkLabel: "How online works" },
            ]}
          />
        </Section>

        <FaqSection items={COURSE_FAQ} title="About" accent="the course." />
      </PageBody>
    </MarketingShell>
  );
}
