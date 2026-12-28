import { BookMarked, MessageCircle, Search } from "lucide-react";
import { ShelfHero } from "@/components/heroes/ShelfHero";
import { PageTransition } from "@/components/motion/PageTransition";
import { CardGrid } from "@/components/page/CardGrid";
import { PageBody } from "@/components/page/PageBody";
import { Section } from "@/components/page/Section";
import { TopicMap } from "@/components/page/TopicMap";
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
    <PageTransition>
      <ShelfHero />
      <PageBody stripSecondary={{ href: "/past-papers", label: "Exam practice" }}>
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
              { icon: Search, title: "Find your topic", body: "Pick a book on the shelf, or use the map to match a topic to its book." },
              { icon: MessageCircle, title: "Ask SKH", body: `Call ${siteConfig.contact.phoneDisplay} or email ${siteConfig.contact.email} for price and availability.` },
              { icon: BookMarked, title: "Bring it to class", body: "Use it alongside the topic you are studying that week." },
            ]}
          />
          <p className="pg-source">
            Books are published by SKH.
          </p>
        </Section>
      </PageBody>
    </PageTransition>
  );
}
