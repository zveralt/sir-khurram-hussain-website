import type { Metadata } from "next";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using Sir Khurram Hussain’s website.",
};

// TODO(client): review this page before launch.
export default function TermsPage() {
  return (
    <MarketingShell>
      <PageHeader eyebrow="Terms" title="Terms of use" lede="Last updated December 2026." />
      <section className="shell pb-24 legal-copy">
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
      </section>
    </MarketingShell>
  );
}
