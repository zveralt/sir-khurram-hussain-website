import Image from "next/image";
import { GhostLink } from "@/components/page/BookButton";
import { networksLabel } from "@/lib/admissions";
import { portraits } from "@/lib/media";

/** Wide portrait. Below the hero, the only place that says how long he has taught. */
export function MeetSir() {
  return (
    <section id="about" className="section-anchor story-meet">
      <div className="shell meet">
        <div className="meet__text">
          <h2>
            Meet <span className="widget-section-header__title-gradient">Sir Khurram.</span>
          </h2>
          <p>
            He has taught Cambridge O Level Islamiyat for more than ten years, at every {networksLabel()} campus in
            Karachi and live online.
          </p>
          <GhostLink href="/about">Read his story</GhostLink>
        </div>
        <div className="meet__portrait">
          <Image src={portraits.formal} alt="Sir Khurram Hussain" width={1000} height={1250} sizes="(max-width: 899px) 92vw, 720px" />
        </div>
      </div>
    </section>
  );
}
