import { CalendarDays } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { BookButton } from "@/components/page/BookButton";
import { PageBody } from "@/components/page/PageBody";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { FaqSection, FeeCard, Timetable } from "@/components/page/blocks";
import { feeRangeLabel, networksLabel, scheduleLabel } from "@/lib/admissions";
import { FEES_FAQ } from "@/lib/faq";
import { COURSE_HREF } from "@/lib/navigation";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Timings and fees",
  description: `O Level Islamiyat with Sir Khurram Hussain: ${feeRangeLabel()}, first class free. ${scheduleLabel()}, at ${networksLabel()} campuses in Karachi and online.`,
  path: "/fees",
});

export default function FeesPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow="Timings & fees"
        title="Weekend classes."
        accent="Clear fees."
        lede={`${scheduleLabel()}. Your first class is a free orientation.`}
        actions={<BookButton />}
        facts={["Saturday", "Sunday", "Friday extras"]}
        emblem={{ icon: CalendarDays, points: 7, lit: [4, 5, 6] }}
      />
      <PageBody stripSecondary={{ href: COURSE_HREF, label: "See the course" }}>
        <Section
          id="timings"
          eyebrow="Timings"
          title="Find your campus,"
          accent="or join online."
          lede="Two batches run at every campus. Tell us which one suits you and we’ll send the exact time."
        >
          <Timetable />
        </Section>
        <Section
          id="fee"
          alt
          eyebrow="Fees"
          title="Simple fees."
          accent="Free first class."
          lede="Come to the orientation class first. Decide after it."
        >
          <FeeCard />
        </Section>
        <FaqSection items={FEES_FAQ} title="Before" accent="you join." />
      </PageBody>
    </MarketingShell>
  );
}
