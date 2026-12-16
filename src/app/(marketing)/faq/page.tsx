import type { Metadata } from "next";
import { KnowledgeFaq } from "@/components/sections/KnowledgeFaq";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "Answers about Sir Khurram Hussain’s O Level Islamiyat classes: fees, timings, campuses, online classes, and the free orientation class.",
};

export default function FaqPage() {
  return (
    <MarketingShell>
      <PageHeader
        eyebrow="Knowledge"
        title={
          <>
            Questions,{" "}
            <span className="text-accent-hot">answered.</span>
          </>
        }
        lede="Classes, fees, timings, and joining online."
      />
      <KnowledgeFaq compact />
    </MarketingShell>
  );
}
