import { PageTransition } from "@/components/motion/PageTransition";
import { BookButton } from "@/components/page/BookButton";
import { FaqList } from "@/components/page/FaqList";
import { PageBody } from "@/components/page/PageBody";
import { PageHero } from "@/components/page/PageHero";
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
      <PageHero
        eyebrow="Questions"
        title="Ask away."
        accent="Here are the usual ones."
        lede="Joining, timings, fees, online classes and the exam, in plain words."
        actions={<BookButton />}
      />
      <PageBody>
        <section className="section-anchor section-premium pg-section">
          <div className="shell">
            <div className="pg-split">
              <nav className="pg-jump" aria-label="Question topics">
                {FAQ_GROUPS.map((g) => (
                  <a key={g.id} href={`#${g.id}`}>
                    {g.title}
                  </a>
                ))}
              </nav>
              <div>
                {FAQ_GROUPS.map((g, i) => (
                  <div key={g.id} id={g.id} className="pg-faq-group">
                    <h2>{g.title}</h2>
                    <FaqList items={g.items} openFirst={i === 0} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </PageBody>
    </PageTransition>
  );
}
