import type { Metadata } from "next";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { StudyHubSection } from "@/components/sections/StudyHubSection";

export const metadata: Metadata = {
  title: "Study library",
  description:
    "The thirteen O Level Islamiyat companion books listed on SKH’s books-and-notes index, sorted by Qur’an, Seerah, Hadith, History, Faith & Practice, and Examination.",
};

export default function LibraryPage() {
  return (
    <MarketingShell>
      <PageHeader
        eyebrow="Study library"
        title={
          <>
            Thirteen companions. <span className="text-accent-hot">Every topic.</span>
          </>
        }
        lede="The published O Level Islamiyat companions, sorted by topic. Each title links to SKH’s books-and-notes page."
      />
      <StudyHubSection />
    </MarketingShell>
  );
}
