import type { CSSProperties } from "react";
import { HeroText, HeroTitle } from "@/components/heroes/HeroCopy";
import { TopicSlip } from "@/components/heroes/TopicSlip";
import { BookButton, GhostLink } from "@/components/page/BookButton";
import { SYLLABUS_NODES } from "@/lib/syllabus";

const PAPERS = ["1", "2"] as const;

/** Centred. Two exam papers slide apart and the nine topics fan out of them like index tabs. */
export function CourseHero() {
  return (
    <header className="hero-course">
      <div className="hero-course__copy">
        <HeroTitle title="O Level Islamiyat." accent="Taught properly." />
        <HeroText lede="The full Cambridge 2058 syllabus with Sir Khurram Hussain, on campus in Karachi or live online. Your first class is free.">
          <BookButton />
          <GhostLink href="/fees">Timings &amp; fees</GhostLink>
        </HeroText>
      </div>
      <nav className="topic-fan" aria-label="The nine topics">
        {PAPERS.map((paper) => {
          const topics = SYLLABUS_NODES.filter((t) => t.paper === paper);
          return (
            <div key={paper} className={`topic-fan__set topic-fan__set--${paper}`}>
              <ul>
                {topics.map((t, i) => (
                  <li key={t.id} style={{ "--k": i - (topics.length - 1) / 2, "--i": i } as CSSProperties}>
                    <TopicSlip id={t.id} n={Number(t.n)} title={t.title} />
                  </li>
                ))}
              </ul>
              <div className="exam-paper" aria-hidden>
                <p className="exam-paper__name">Islamiyat 2058</p>
                <p className="exam-paper__n">
                  Paper <strong>{paper}</strong>
                </p>
                <p className="exam-paper__facts">
                  <span>1h 30m</span>
                  <span>50 marks</span>
                </p>
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          );
        })}
        <p className="topic-fan__hint">Tap a topic to see its name. Tap again to open it.</p>
      </nav>
    </header>
  );
}
