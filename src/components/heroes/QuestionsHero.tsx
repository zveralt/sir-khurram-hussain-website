"use client";

import { Search, X } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { HeroTitle } from "@/components/heroes/HeroCopy";
import { FaqList } from "@/components/page/FaqList";
import type { QA } from "@/lib/faq";
import { siteConfig } from "@/lib/site-config";

type Group = { id: string; title: string; items: QA[] };

/** Words people type for things the answers call something else. */
const SAME: Record<string, string> = {
  price: "fee",
  cost: "fee",
  money: "fee",
  charges: "fee",
  pay: "fee",
  expensive: "fee",
  timing: "when time",
  time: "when time",
  location: "where campus",
  address: "where campus",
  whatsapp: "whatsapp",
  trial: "free",
  demo: "free",
  mother: "parent",
  father: "parent",
  notes: "book",
};
/** Little words that would match everything. */
const SKIP = new Set(["a", "an", "the", "is", "are", "i", "do", "does", "to", "of", "in", "for", "how", "what", "can", "my", "much", "many", "it", "me", "you", "your", "we", "be", "will", "have", "there", "any", "get", "with", "and", "or", "on", "at", "if"]);

const plain = (s: string) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9*]+/g, " ").trim();
const stem = (w: string) => (w.length > 3 ? w.replace(/(ies|es|s)$/, "") : w);

function search(groups: Group[], query: string): Group[] {
  const typed = plain(query).split(" ").filter(Boolean);
  const words = typed.filter((w) => !SKIP.has(w));
  const wanted = words.length ? words : typed;
  if (!wanted.length) return groups;
  return groups
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => {
        const text = plain(`${g.title} ${i.q} ${i.a}`);
        return wanted.every((w) => [stem(w), ...(SAME[w] ?? SAME[stem(w)] ?? "").split(" ").filter(Boolean)].some((x) => text.includes(x)));
      }),
    }))
    .filter((g) => g.items.length);
}

/** One very large search box. The questions under it narrow with every letter. */
export function QuestionsHero({ groups, children }: { groups: Group[]; children: ReactNode }) {
  const [query, setQuery] = useState("");
  const box = useRef<HTMLInputElement>(null);
  const shown = search(groups, query);
  const count = shown.reduce((n, g) => n + g.items.length, 0);
  const asking = plain(query).length > 0;
  const { phoneDisplay, phoneTel, email } = siteConfig.contact;

  // "/" jumps to the search box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement | null)?.closest("input, textarea, select")) return;
      e.preventDefault();
      box.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="hero-ask">
        <HeroTitle title="Ask away." accent="Here are the usual ones." />
        <form role="search" className="hero-ask__box" onSubmit={(e) => e.preventDefault()}>
          <Search aria-hidden />
          <input
            ref={box}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setQuery("")}
            onFocus={(e) => {
              // On a phone the keyboard covers half the screen, so the box moves up to leave room for answers.
              if (window.innerWidth < 768) window.scrollTo({ top: e.target.getBoundingClientRect().top + scrollY - 88, behavior: "smooth" });
            }}
            placeholder="Type your question"
            aria-label="Search the questions"
            autoComplete="off"
            enterKeyHint="search"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear the search"
              onClick={() => {
                setQuery("");
                box.current?.focus();
              }}
            >
              <X aria-hidden />
            </button>
          ) : null}
        </form>
        <p className="hero-ask__count" role="status">
          {asking ? `${count} ${count === 1 ? "answer" : "answers"}` : `${count} questions about joining, fees, classes and the exam`}
        </p>
      </header>
      <div className="home-rest pg-body">
        <section className="section-premium pg-section hero-ask__answers" aria-label="Questions and answers">
          <div className="shell">
            {shown.map((g) => (
              <div key={g.id} id={g.id} className="pg-faq-group">
                <h2>{g.title}</h2>
                <FaqList key={asking ? query : "all"} items={g.items} openFirst={asking && g === shown[0]} />
              </div>
            ))}
            {count === 0 ? (
              <div className="hero-ask__none">
                <h2>No answer here yet.</h2>
                <p>
                  Try one word, like “fee” or “online”. Or ask us: call <a href={`tel:${phoneTel}`}>{phoneDisplay}</a> or email{" "}
                  <a href={`mailto:${email}`}>{email}</a>.
                </p>
              </div>
            ) : null}
          </div>
        </section>
        {children}
      </div>
    </>
  );
}
