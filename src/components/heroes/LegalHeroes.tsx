import { HeroTitle } from "@/components/heroes/HeroCopy";

const UPDATED = "Last updated December 2026.";

/** Your details, covered up. */
export function PrivacyHero() {
  return (
    <header className="hero-legal hero-legal--privacy">
      <dl aria-hidden>
        {["Name", "WhatsApp", "Email", "Note"].map((k) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd />
          </div>
        ))}
      </dl>
      <div>
        <HeroTitle title="Your details." accent="Kept private." />
        <p className="pg-hero__lede">{UPDATED}</p>
      </div>
    </header>
  );
}

/** The terms, as a contents page. */
export function TermsHero({ parts }: { parts: { id: string; title: string }[] }) {
  return (
    <header className="hero-legal hero-legal--terms">
      <HeroTitle title="Terms of use." accent="Kept short." />
      <p className="pg-hero__lede">{UPDATED}</p>
      <nav aria-label="On this page">
        <ol>
          {parts.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`}>{p.title}</a>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
}
