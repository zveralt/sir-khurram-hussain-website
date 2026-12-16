import type { Metadata } from "next";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { FeesSection } from "@/components/admissions/FeesSection";
import { WhereHeTeaches } from "@/components/admissions/WhereHeTeaches";
import { HomeFaq } from "@/components/admissions/HomeFaq";
import { EnrollmentSection } from "@/components/sections/EnrollmentSection";
import { feeRangeLabel, scheduleLabel } from "@/lib/admissions";

export const metadata: Metadata = {
  title: "Fees & timings",
  description: `O Level Islamiyat fees with Sir Khurram Hussain: ${feeRangeLabel()}, first class free. ${scheduleLabel()}.`,
};

export default function FeesPage() {
  return (
    <MarketingShell>
      <PageHeader
        eyebrow="Fees & timings"
        title={
          <>
            Clear fees. <span className="text-accent-hot">Weekend classes.</span>
          </>
        }
        lede={`${scheduleLabel()}. Your first class is a free orientation.`}
      />
      <FeesSection showLink={false} />
      <WhereHeTeaches />
      <HomeFaq showAllLink />
      <EnrollmentSection sectionId="register" inquirySource="fees-page" />
    </MarketingShell>
  );
}
