import { GhostLink } from "@/components/page/BookButton";
import { FaqSection, MeetSir, Record, Reviews, WaysToJoin } from "@/components/page/blocks";
import { Section } from "@/components/page/Section";
import { EnrollmentSection } from "@/components/sections/EnrollmentSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LearningJourney } from "@/components/sections/LearningJourney";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { MethodSection } from "@/components/sections/MethodSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { SyllabusSection } from "@/components/sections/SyllabusSection";
import { HOME_FAQ } from "@/lib/faq";

export function HomePageContent() {
  return (
    <>
      <HeroSection />
      <div className="home-rest">
        <MethodSection />
        <StatsSection />
        <SyllabusSection />
        <ManifestoSection />
        <LearningJourney />
        <Section
          id="results"
          alt
          eyebrow="Results"
          title="A* students."
          accent="A long record."
          lede="What a decade of teaching one subject looks like."
          aside={<GhostLink href="/results">See results</GhostLink>}
        >
          <Record />
          <Reviews limit={3} />
        </Section>
        <MeetSir />
        <Section
          id="join"
          alt
          eyebrow="Two ways to join"
          title="On campus."
          accent="Or from anywhere."
          lede="Pick the one that fits your week. The course is the same."
        >
          <WaysToJoin />
        </Section>
        <FaqSection items={HOME_FAQ} title="Before you" accent="ask us." />
        <EnrollmentSection />
      </div>
    </>
  );
}
