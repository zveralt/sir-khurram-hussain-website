import type { Metadata } from "next";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { ResultsTeaser } from "@/components/admissions/ResultsTeaser";
import { WhereHeTeaches } from "@/components/admissions/WhereHeTeaches";
import { EnrollmentSection } from "@/components/sections/EnrollmentSection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Results",
  description: `O Level Islamiyat results with Sir Khurram Hussain. ${siteConfig.teaching.resultsSummary}`,
};

export default function ResultsPage() {
  return (
    <MarketingShell>
      <PageHeader
        eyebrow="Results"
        title={
          <>
            {siteConfig.teaching.yearsTeaching} years of <span className="text-accent-hot">A* students.</span>
          </>
        }
        lede={siteConfig.teaching.resultsSummary}
      />
      <ResultsTeaser showLink={false} />
      <WhereHeTeaches />
      <EnrollmentSection sectionId="register" inquirySource="results-page" />
    </MarketingShell>
  );
}
