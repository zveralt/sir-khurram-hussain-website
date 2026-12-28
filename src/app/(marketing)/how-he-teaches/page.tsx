import { Lightbulb } from "lucide-react";
import { Draw } from "@/components/motion/Draw";
import { PageTransition } from "@/components/motion/PageTransition";
import { BookButton } from "@/components/page/BookButton";
import { PageBody } from "@/components/page/PageBody";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { AnswerStudio } from "@/components/sections/AnswerStudio";
import { LearningJourney } from "@/components/sections/LearningJourney";
import { MethodIllustration } from "@/components/widgets/method-illustrations";
import { METHOD_STEPS } from "@/lib/method";
import { pageMeta } from "@/lib/page-meta";
import { TIMES_OF_YOUTH_URL } from "@/lib/teacher";
import { COURSE_HREF } from "@/lib/navigation";

export const metadata = pageMeta({
  title: "How he teaches O Level Islamiyat",
  description:
    "Concept, source, structure, practice. How Sir Khurram Hussain teaches O Level Islamiyat, from the first idea to a finished exam answer.",
  path: "/how-he-teaches",
});

const WHY: Record<(typeof METHOD_STEPS)[number]["id"], string> = {
  concept: "A question can be worded many ways. A student who knows the idea can answer all of them.",
  sources: "A reference earns its place when the student can say what it means and why it is there.",
  writing: "Good knowledge loses marks when it arrives in the wrong order.",
  practice: "Ninety minutes feels short the first time. The first time should not be the real exam.",
};

export default function HowHeTeachesPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="How he teaches"
        title="Understand it first."
        accent="Then write it."
        lede="Every topic moves through the same four steps, so a student always knows where they are and what comes next."
        actions={<BookButton />}
        facts={["Concept", "Source", "Structure", "Practice"]}
        emblem={{ icon: Lightbulb, points: 4 }}
      />
      <PageBody stripSecondary={{ href: COURSE_HREF, label: "See the course" }}>
        <Section id="movements" eyebrow="The method" title="Four movements." accent="One discipline.">
          <ol className="pg-moves">
            {METHOD_STEPS.map((s) => (
              <li key={s.id}>
                <Draw className="pg-move" to={0.5}>
                <div className="widget-glass-card pg-move__art" aria-hidden>
                  <MethodIllustration kind={s.illustration} />
                </div>
                <div>
                  <h3>{s.title}</h3>
                  <p className="pg-move__lead">{s.body}</p>
                </div>
                <p className="pg-move__why">
                  <strong>Why it matters</strong>
                  {WHY[s.id]}
                </p>
                </Draw>
              </li>
            ))}
          </ol>
        </Section>

        <section id="beliefs" className="section-anchor section-premium section-premium--alt pg-section">
          <div className="pg-section__glow" aria-hidden />
          <div className="shell">
            <figure className="pg-quote">
              <blockquote cite={TIMES_OF_YOUTH_URL}>
                <p>
                  “Education is an art; the art of learning, the art of implementing, <em>the art of understanding.”</em>
                </p>
              </blockquote>
              <figcaption>
                Sir Khurram Hussain in{" "}
                <a href={TIMES_OF_YOUTH_URL} target="_blank" rel="noopener noreferrer">
                  Times of Youth
                </a>
              </figcaption>
            </figure>
            <ul className="pg-beliefs">
              <li>
                <h3>Meaning before memory</h3>
                <p>Students learn why an answer earns marks before they practise writing it.</p>
              </li>
              <li>
                <h3>One step, then the next</h3>
                <p>Concept, then composition, then timed work. Nothing is left to cram at the end.</p>
              </li>
              <li>
                <h3>Writing is a habit</h3>
                <p>A clear answer under time comes from writing every week, on campus and online.</p>
              </li>
            </ul>
          </div>
        </section>

        <AnswerStudio />
        <LearningJourney />
      </PageBody>
    </PageTransition>
  );
}
