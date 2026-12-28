import { HeroText, HeroTitle } from "@/components/heroes/HeroCopy";
import { LessonScreen } from "@/components/heroes/LessonScreen";
import { BookButton, GhostLink } from "@/components/page/BookButton";
import { siteConfig } from "@/lib/site-config";

const AREAS = [
  ["The topic", "What today’s class is about."],
  ["The lesson", "He explains the passage and marks it as he goes."],
  ["Your notes", "A place to write down the idea."],
];

/** A labelled drawing. The headline runs in one line, and the laptop below it is cut off by the bottom of the hero. */
export function LessonHero() {
  return (
    <header className="hero-lesson">
      <div className="hero-lesson__copy">
        <HeroTitle title="Same teacher." accent="Wherever you are." />
        <div className="hero-lesson__row">
          <HeroText
            lede={`Live O Level Islamiyat with Sir Khurram on ${siteConfig.teaching.online.platform}, for students across Pakistan and abroad.`}
          >
            <BookButton query="?join=online" />
            <GhostLink href="/fees">Timings &amp; fees</GhostLink>
          </HeroText>
        </div>
      </div>
      <div className="hero-lesson__stage">
        <LessonScreen />
        <ol className="hero-lesson__labels" aria-label="How a live lesson is laid out">
          {AREAS.map(([name, what]) => (
            <li key={name}>
              <strong>{name}</strong>
              <span>{what}</span>
            </li>
          ))}
        </ol>
      </div>
    </header>
  );
}
