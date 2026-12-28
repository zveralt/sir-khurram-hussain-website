import { HeroText, HeroTitle } from "@/components/heroes/HeroCopy";
import { BookButton, GhostLink } from "@/components/page/BookButton";

/** Two squares make the star. Seven of the eight sides are there, and the last one draws itself. */
export function LostHero() {
  return (
    <header className="hero-lost">
      <svg viewBox="-150 -150 300 300" aria-hidden>
        <rect x="-100" y="-100" width="200" height="200" />
        <path d="M0 -141.4L-141.4 0L0 141.4L141.4 0" />
        <path className="hero-lost__line" d="M0 -141.4L141.4 0" pathLength={1} />
      </svg>
      <div className="hero-lost__copy">
        <HeroTitle title="This page" accent="isn’t here." />
        <HeroText lede="The link may be old. Here is the way back.">
          <GhostLink href="/">Go home</GhostLink>
          <BookButton />
        </HeroText>
      </div>
    </header>
  );
}
