import { MarketingShell } from "@/components/layout/MarketingShell";
import { BookButton, GhostLink } from "@/components/page/BookButton";
import { PageBody } from "@/components/page/PageBody";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { Portrait, WaysToJoin } from "@/components/page/blocks";
import { networksLabel } from "@/lib/admissions";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";
import { TIMES_OF_YOUTH_URL } from "@/lib/teacher";

const t = siteConfig.teaching;

export const metadata = pageMeta({
  title: "About",
  description: `Sir Khurram Hussain has taught Cambridge O Level Islamiyat for more than ten years, at ${networksLabel()} campuses in Karachi and online.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow="About"
        title="Sir Khurram Hussain."
        accent="Teacher first."
        lede="More than ten years of teaching O Level Islamiyat, always starting with understanding."
        actions={
          <>
            <BookButton />
            <GhostLink href="/how-he-teaches">How he teaches</GhostLink>
          </>
        }
        visual={<Portrait sizes="(max-width: 1023px) 90vw, 432px" priority />}
      />
      <PageBody stripSecondary={{ href: "/how-he-teaches", label: "How he teaches" }}>
        <section id="story" className="section-anchor section-premium pg-section">
          <div className="shell">
            <div className="pg-split">
              <div className="pg-head" data-reveal>
                <div>
                  <p className="widget-section-header__eyebrow">His story</p>
                  <h2 className="widget-section-header__title">
                    He wanted to teach <span className="widget-section-header__title-gradient">from early on.</span>
                  </h2>
                </div>
              </div>
              <div className="pg-story" data-reveal>
                <p>
                  He has spoken about wanting to teach from early in life, and about the university mentor who influenced him
                  along the way.
                </p>
                <p>
                  Today he teaches Cambridge O Level Islamiyat at every {networksLabel()} campus in Karachi, and live online
                  on {t.online.platform}. Many of his students go on to earn A* and distinction grades.
                </p>
                <p>
                  He describes education as mental, spiritual and personal growth, something larger than chasing grades. That is why
                  his classes begin with meaning.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="interview" className="section-anchor section-premium section-premium--alt pg-section">
          <div className="pg-section__glow" aria-hidden />
          <div className="shell">
            <figure className="pg-quote" data-reveal>
              <blockquote cite={TIMES_OF_YOUTH_URL}>
                <p>
                  “To me, education is not just about studying and exams. <em>Education is an art.”</em>
                </p>
              </blockquote>
              <figcaption>
                From his interview with{" "}
                <a href={TIMES_OF_YOUTH_URL} target="_blank" rel="noopener noreferrer">
                  Times of Youth
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        <Section id="where" eyebrow="Where he teaches" title="In Karachi," accent="and wherever you are.">
          <WaysToJoin />
        </Section>
      </PageBody>
    </MarketingShell>
  );
}
