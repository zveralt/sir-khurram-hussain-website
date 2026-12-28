import { BookMarked, ListChecks, MessageSquareText, Timer, Trophy } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { BookButton, GhostLink } from "@/components/page/BookButton";
import { CardGrid } from "@/components/page/CardGrid";
import { PageBody } from "@/components/page/PageBody";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { Record, Reviews } from "@/components/page/blocks";
import { pageMeta } from "@/lib/page-meta";
import { hasTestimonials, siteConfig } from "@/lib/site-config";

const t = siteConfig.teaching;

export const metadata = pageMeta({
  title: "O Level Islamiyat results",
  description: `${t.resultsSummary} Taught by Sir Khurram Hussain in Karachi and online.`,
  path: "/results",
});

export default function ResultsPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow="Results"
        title="A* students."
        accent="A long record."
        lede="More than ten years of teaching one subject, and of students who earned A* and distinctions in it."
        actions={
          <>
            <BookButton />
            <GhostLink href="/how-he-teaches">How he teaches</GhostLink>
          </>
        }
        emblem={{ icon: Trophy, points: 10 }}
      />
      <PageBody stripSecondary={{ href: "/how-he-teaches", label: "How he teaches" }}>
        <Section
          id="record"
          eyebrow="Track record"
          title="More than ten years."
          accent="One subject."
        >
          <Record />
        </Section>

        {hasTestimonials() ? (
          <Section id="reviews" alt eyebrow="Reviews" title="In their words." accent="Students and parents.">
            <Reviews />
          </Section>
        ) : null}

        <Section
          id="what-it-takes"
          alt
          eyebrow="Behind the grade"
          title="What a strong answer has"
          accent="that others miss."
          lede="These four things are practised in class until they come naturally."
        >
          <CardGrid
            columns={4}
            items={[
              { icon: ListChecks, title: "It answers the question", body: "Only the points that were asked for, and nothing that wasn’t." },
              { icon: BookMarked, title: "It uses the source", body: "A precise reference from the Qur’an, Hadith or history." },
              { icon: MessageSquareText, title: "It explains why", body: "Each fact is tied back to its meaning for Muslims." },
              { icon: Timer, title: "It finishes on time", body: "Written often enough under the clock to feel familiar." },
            ]}
          />
        </Section>
      </PageBody>
    </MarketingShell>
  );
}
