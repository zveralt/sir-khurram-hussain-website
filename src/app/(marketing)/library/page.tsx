import { BookMarked, Library, MessageCircle, Search } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { CardGrid } from "@/components/page/CardGrid";
import { PageBody } from "@/components/page/PageBody";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { Shelf } from "@/components/page/Shelf";
import { TopicMap } from "@/components/page/TopicMap";
import { GhostLink } from "@/components/page/BookButton";
import { SKH_BOOKS_URL } from "@/lib/library";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMeta({
  title: "Study library",
  description:
    "Thirteen O Level Islamiyat companion books from SKH, sorted by topic, with an interactive map of the 2058 syllabus.",
  path: "/library",
});

export default function LibraryPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow="Study library"
        title="Thirteen books."
        accent="Every topic."
        lede="The SKH companions for O Level Islamiyat, from the Qur’anic passages to the final review."
        actions={
          <>
            <GhostLink href="#books">Browse the books</GhostLink>
            <GhostLink href="/past-papers">Exam practice</GhostLink>
          </>
        }
        emblem={{ icon: Library, points: 13 }}
      />
      <PageBody stripSecondary={{ href: "/past-papers", label: "Exam practice" }}>
        <Section
          id="books"
          eyebrow="The books"
          title="Pick a topic,"
          accent="find the book."
          lede="Each cover opens SKH’s books and notes page."
        >
          <Shelf />
        </Section>
        <Section
          id="map"
          alt
          eyebrow="Syllabus map"
          title="Nine topics."
          accent="One subject."
          lede="Tap a number to see what the topic covers and which book goes with it."
        >
          <TopicMap />
        </Section>
        <Section id="get-a-book" eyebrow="How to get one" title="Three steps" accent="to your copy.">
          <CardGrid
            numbered
            items={[
              { icon: Search, title: "Find your topic", body: "Filter the shelf above, or use the map to match a topic to its book." },
              { icon: MessageCircle, title: "Ask SKH", body: `Call ${siteConfig.contact.phoneDisplay} or email ${siteConfig.contact.email} for price and availability.` },
              { icon: BookMarked, title: "Bring it to class", body: "Use it alongside the topic you are studying that week." },
            ]}
          />
          <p className="pg-source">
            Books are published by SKH.{" "}
            <a href={SKH_BOOKS_URL} target="_blank" rel="noopener noreferrer">
              See SKH’s books and notes
            </a>
            .
          </p>
        </Section>
      </PageBody>
    </MarketingShell>
  );
}
