import { BookShelf } from "@/components/heroes/BookShelf";
import { HeroText, HeroTitle } from "@/components/heroes/HeroCopy";
import { GhostLink } from "@/components/page/BookButton";

/** Shelf above, words below. The books run from one side of the window to the other. */
export function ShelfHero() {
  return (
    <header id="books" className="hero-shelf">
      <BookShelf>
        <HeroTitle title="Thirteen books." accent="Every topic." />
        <HeroText lede="The SKH companions for O Level Islamiyat, from the Qur’anic passages to the final review.">
          <GhostLink href="#get-a-book">Get a copy</GhostLink>
          <GhostLink href="/past-papers">Exam practice</GhostLink>
        </HeroText>
      </BookShelf>
    </header>
  );
}
