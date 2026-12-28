import { QuestionsHero } from "@/components/heroes/QuestionsHero";
import { PageTransition } from "@/components/motion/PageTransition";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { FAQ_GROUPS } from "@/lib/faq";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Questions",
  description:
    "Answers about Sir Khurram Hussain’s O Level Islamiyat classes: fees, timings, campuses, online classes, and the free orientation class.",
  path: "/faq",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
};

export default function FaqPage() {
  return (
    <PageTransition>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <QuestionsHero groups={FAQ_GROUPS}>
        <ClosingCtaSection />
      </QuestionsHero>
    </PageTransition>
  );
}
