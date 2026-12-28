import { MarketingShell } from "@/components/layout/MarketingShell";
import { PageBody } from "@/components/page/PageBody";
import { PageHero } from "@/components/page/PageHero";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMeta({
  title: "Terms",
  description: "Terms for using Sir Khurram Hussain’s website.",
  path: "/terms",
});

// TODO(client): review this page before launch.
export default function TermsPage() {
  return (
    <MarketingShell>
      <PageHero eyebrow="Terms" title="Terms of use." accent="Kept short." lede="Last updated December 2026." />
      <PageBody strip={false}>
      <section>
        <div className="shell">
        <div className="legal-copy">
        <h2>About this site</h2>
        <p>
          This website introduces Sir Khurram Hussain’s O Level Islamiyat classes. Booking an orientation class
          here is a request, not a confirmed seat. Batches, timings, and fees are confirmed directly with you.
        </p>
        <h2>Fees</h2>
        <p>Fees shown are a guide and can differ by campus and mode. The confirmed fee is the one given when you join.</p>
        <h2>Study material</h2>
        <p>
          Companion books listed here follow SKH’s public index. Cambridge syllabus documents and past papers
          belong to Cambridge International and are linked, not reproduced.
        </p>
        <h2>Contact</h2>
        <p>
          Questions:{" "}
          <a className="link-u text-fg" href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
          .
        </p>
        </div>
        </div>
      </section>
      </PageBody>
    </MarketingShell>
  );
}
