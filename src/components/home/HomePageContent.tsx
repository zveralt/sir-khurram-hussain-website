import { HeroSection } from "@/components/sections/HeroSection";
import { MeetTeacherSection } from "@/components/sections/MeetTeacherSection";
import { MethodSection } from "@/components/sections/MethodSection";
import { EnrollmentSection } from "@/components/sections/EnrollmentSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { TrustStrip } from "@/components/admissions/TrustStrip";
import { CourseSpotlight } from "@/components/admissions/CourseSpotlight";
import { ResultsTeaser } from "@/components/admissions/ResultsTeaser";
import { WhereHeTeaches } from "@/components/admissions/WhereHeTeaches";
import { FeesSection } from "@/components/admissions/FeesSection";
import { PastPapersTeaser } from "@/components/admissions/PastPapersTeaser";
import { HomeFaq } from "@/components/admissions/HomeFaq";

/**
 * Admissions homepage: hero (locked), then the short path a parent needs —
 * course, teacher, method, results, where, fees, practice, questions, booking.
 * Deeper sections live on their own routes (/about, /courses, /library, /results).
 */
export function HomePageContent() {
  return (
    <>
      <HeroSection />
      <div className="home-rest">
        <TrustStrip />
        <CourseSpotlight />
        <MeetTeacherSection />
        <MethodSection />
        <ResultsTeaser />
        <WhereHeTeaches />
        <FeesSection />
        <PastPapersTeaser />
        <HomeFaq limit={5} />
        <EnrollmentSection />
        <ClosingCtaSection />
      </div>
    </>
  );
}
