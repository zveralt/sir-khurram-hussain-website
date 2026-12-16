import Link from "next/link";
import { Check } from "lucide-react";
import { SectionScene } from "@/components/ui/SectionScene";
import { SectionHeader } from "@/components/widgets";
import { siteConfig } from "@/lib/site-config";
import { buildWaLink, feeRangeLabel, networksLabel, ORIENTATION_HREF, scheduleLabel } from "@/lib/admissions";

const t = siteConfig.teaching;

export function FeesSection({ showLink = true }: { showLink?: boolean }) {
  const wa = buildWaLink("fees");
  const included = [
    t.freeOrientation ? "First class is a free orientation" : null,
    scheduleLabel(),
    `On campus at ${networksLabel()}, or online on ${t.online.platform}`,
    "Regular written practice and timed answers",
    t.batchSize.show ? `Batches of about ${t.batchSize.min}–${t.batchSize.max} students` : null,
  ].filter(Boolean) as string[];

  return (
    <section id="fees" className="section-anchor section-premium fees-section section-premium--alt">
      <SectionScene />
      <div className="shell section-premium__shell">
        <div className="fees-section__layout">
          <SectionHeader
            eyebrow="Fees"
            title="Simple fees."
            titleLine2="Free first class."
            lede="Try the orientation class first. Decide after."
          />
          <div className="fees-section__card">
            <p className="fees-section__kicker">O Level Islamiyat · {t.syllabusCode}</p>
            <p className="fees-section__price font-display">{feeRangeLabel()}</p>
            <p className="fees-section__note">{t.fees.note}</p>
            <ul className="fees-section__list">
              {included.map((item) => (
                <li key={item}>
                  <Check className="fees-section__check" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <div className="fees-section__actions">
              <Link href={ORIENTATION_HREF} className="btn btn-primary">
                Book free orientation <span className="arrow">→</span>
              </Link>
              {wa ? (
                <a href={wa} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                  Ask about fees
                </a>
              ) : showLink ? (
                <Link href="/fees" className="btn btn-ghost">
                  Fees &amp; timings
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
