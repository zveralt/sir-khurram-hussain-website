import { AboutHero } from "@/components/heroes/AboutHero";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageBody } from "@/components/page/PageBody";
import { Section } from "@/components/page/Section";
import { WaysToJoin } from "@/components/page/blocks";
import { networksLabel } from "@/lib/admissions";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";

const t = siteConfig.teaching;

export const metadata = pageMeta({
  title: "About",
  description: `Sir Khurram Hussain has taught Cambridge O Level Islamiyat for more than ten years, at ${networksLabel()} campuses in Karachi and online.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageTransition>
      <AboutHero />
      <PageBody stripSecondary={{ href: "/how-he-teaches", label: "How he teaches" }}>
        <section id="story" className="section-anchor section-premium pg-section">
          <div className="shell">
            <div className="pg-split">
              <div className="pg-head">
                <div>
                  <p className="widget-section-header__eyebrow">His story</p>
                  <h2 className="widget-section-header__title">
                    He wanted to teach <span className="widget-section-header__title-gradient">from early on.</span>
                  </h2>
                </div>
              </div>
              <div className="pg-story">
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

        <Section id="where" alt eyebrow="Where he teaches" title="In Karachi," accent="and wherever you are.">
          <WaysToJoin />
        </Section>
      </PageBody>
    </PageTransition>
  );
}
