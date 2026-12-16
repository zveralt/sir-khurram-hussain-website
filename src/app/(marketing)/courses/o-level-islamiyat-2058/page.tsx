import type { Metadata } from "next";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { CourseSpotlight } from "@/components/admissions/CourseSpotlight";
import { FeesSection } from "@/components/admissions/FeesSection";
import { HomeFaq } from "@/components/admissions/HomeFaq";
import { WhereHeTeaches } from "@/components/admissions/WhereHeTeaches";
import { SyllabusSection } from "@/components/sections/SyllabusSection";
import { MethodSection } from "@/components/sections/MethodSection";
import { EnrollmentSection } from "@/components/sections/EnrollmentSection";
import { scheduleLabel } from "@/lib/admissions";

export const metadata: Metadata = {
  title: "O Level Islamiyat 2058 classes",
  description: `Cambridge O Level Islamiyat (2058) with Sir Khurram Hussain at SKH and Veritas campuses in Karachi and online on Aark Academy. ${scheduleLabel()}. First class free.`,
  alternates: { canonical: "/courses/o-level-islamiyat-2058" },
};

export default function IslamiyatCoursePage() {
  return (
    <MarketingShell>
      <PageHeader
        eyebrow="Course · 2058"
        title={
          <>
            O Level Islamiyat <span className="text-accent-hot">with Sir Khurram.</span>
          </>
        }
        lede="Both papers, taught in order, with regular written practice toward Cambridge answers."
      />
      <CourseSpotlight withHeader={false} headingLevel="h2" />
      <SyllabusSection />
      <MethodSection />
      <WhereHeTeaches />
      <FeesSection />
      <HomeFaq showAllLink />
      <EnrollmentSection sectionId="register" inquirySource="course-page" />
    </MarketingShell>
  );
}
