import { Mail, MapPin, Phone } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { PageBody } from "@/components/page/PageBody";
import { Section } from "@/components/page/Section";
import { FaqSection } from "@/components/page/blocks";
import { EnrollmentSection } from "@/components/sections/EnrollmentSection";
import { FEES_FAQ } from "@/lib/faq";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMeta({
  title: "Book a free class",
  description:
    "Book a free O Level Islamiyat orientation class with Sir Khurram Hussain, on campus in Karachi or online. It takes a minute.",
  path: "/book",
});

const { phoneDisplay, phoneTel, email } = siteConfig.contact;

export default function BookPage() {
  return (
    <MarketingShell>
      <PageBody strip={false}>
        <EnrollmentSection asPage inquirySource="book-page" />
        <Section id="contact" eyebrow="Other ways" title="Rather talk?" accent="We’re here.">
          <ul className="pg-docs">
            <li>
              <a className="widget-glass-card" href={`tel:${phoneTel}`}>
                <strong>
                  Call us <Phone strokeWidth={1.5} aria-hidden />
                </strong>
                <span>{phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a className="widget-glass-card" href={`mailto:${email}`}>
                <strong>
                  Email us <Mail strokeWidth={1.5} aria-hidden />
                </strong>
                <span>{email}</span>
              </a>
            </li>
            <li>
              <a className="widget-glass-card" href="/fees#timings">
                <strong>
                  Find a campus <MapPin strokeWidth={1.5} aria-hidden />
                </strong>
                <span>Areas, days and phone numbers</span>
              </a>
            </li>
          </ul>
        </Section>
        <FaqSection items={FEES_FAQ} title="Before" accent="you come." />
      </PageBody>
    </MarketingShell>
  );
}
