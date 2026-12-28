import { HeroText, HeroTitle } from "@/components/heroes/HeroCopy";
import { Week } from "@/components/heroes/Week";
import { BookButton } from "@/components/page/BookButton";
import { feeRangeLabel, networksLabel } from "@/lib/admissions";
import { siteConfig } from "@/lib/site-config";

const t = siteConfig.teaching;

/** Full width. The week runs from one side of the window to the other, with the class days lit. */
export function WeekHero() {
  const time = t.schedule.times ?? "Time confirmed when you book";
  return (
    <header className="hero-week">
      <div className="hero-week__copy">
        <HeroTitle title="Weekend classes." accent="Clear fees." />
        <div>
          <HeroText lede={`${feeRangeLabel()}. Your first class is free, so you can decide after it.`}>
            <BookButton />
          </HeroText>
        </div>
      </div>
      <Week
        main={t.schedule.main}
        extra={t.schedule.extra}
        ways={{
          campus: { label: "On campus", where: `At every ${networksLabel()} campus`, note: `${t.batchesPerCampus} batches at each one`, time },
          online: { label: "Online", where: `Live on ${t.online.platform}`, note: "Join from anywhere", time },
        }}
      />
    </header>
  );
}
