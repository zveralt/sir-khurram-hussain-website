import { FourMovements } from "@/components/home/FourMovements";
import { HisWords } from "@/components/home/HisWords";
import { JoinPanel } from "@/components/home/JoinPanel";
import { MeetSir } from "@/components/home/MeetSir";
import { NineTopics } from "@/components/home/NineTopics";
import { GhostLink } from "@/components/page/BookButton";
import { FaqList } from "@/components/page/FaqList";
import { EnrollmentSection } from "@/components/sections/EnrollmentSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HOME_FAQ } from "@/lib/faq";

/** One story, a different rhythm at each step. The order and the reasons are in DESIGN.md under "Home". */
export function HomePageContent() {
  return (
    <>
      <HeroSection />
      <div className="home-rest">
        <div className="home-story">
          <FourMovements />
          <NineTopics />
          <HisWords />
          <MeetSir />
          <JoinPanel />
          <section id="faq" className="section-anchor story-faq">
            <div className="shell">
              <h2>Before you ask us.</h2>
              <FaqList items={HOME_FAQ} openFirst={false} />
              <GhostLink href="/faq">All questions</GhostLink>
            </div>
          </section>
          <EnrollmentSection />
        </div>
      </div>
    </>
  );
}
