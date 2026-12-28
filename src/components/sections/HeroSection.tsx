import Image from "next/image";
import Link from "next/link";
import { Depth } from "@/components/motion/Depth";
import { HeadlineReveal } from "@/components/motion/HeadlineReveal";
import { HeroPortraitDesktop } from "@/components/sections/HeroPortraitDesktop";
import { portraits } from "@/lib/media";

export function HeroSection() {
  return (
    <section id="top" className="section-anchor hero-campaign hero-scope">
      {/* Lazy plus display:none on the other theme's plate means only one of the two downloads. */}
      <Depth shift={150} className="hero-campaign__plates" layerClassName="hero-campaign__plates-layer">
        <Image
          src={portraits.heroBackground}
          alt=""
          fill
          loading="lazy"
          fetchPriority="high"
          quality={90}
          sizes="(max-width: 767px) 150vw, 100vw"
          className="hero-campaign__plate hero-campaign__plate--dark"
        />
        <Image
          src={portraits.heroBackgroundLight}
          alt=""
          fill
          loading="lazy"
          fetchPriority="high"
          quality={90}
          sizes="(max-width: 767px) 150vw, 100vw"
          className="hero-campaign__plate hero-campaign__plate--light"
        />
      </Depth>
      <div className="hero-campaign__backdrop" aria-hidden>
        <div className="hero-campaign__atmo hero-campaign__atmo--vertical" />
        <div className="hero-campaign__atmo hero-campaign__atmo--lateral" />
        <div className="hero-campaign__atmo hero-campaign__atmo--accent" />
        <div className="hero-campaign__atmo hero-campaign__atmo--glow" />
      </div>

      <div className="hero-mural" aria-hidden>
        <div className="hero-mural__track">
          <span>Understanding · Islamiyat · Knowledge · </span>
          <span>Understanding · Islamiyat · Knowledge · </span>
        </div>
      </div>

      <div className="hero-campaign__overlays" aria-hidden>
        <div className="hero-overlay hero-overlay--left" />
        <div className="hero-overlay hero-overlay--vignette" />
        <div className="hero-overlay hero-overlay--portrait-radial" />
        <div className="hero-overlay hero-overlay--grain" />
        <div className="hero-overlay hero-overlay--fine-grid" />
      </div>

      <div className="hero-campaign__bg-grid" aria-hidden>
        <div className="hero-campaign__bg-grid-base studio-grid-base" />
        <div className="hero-campaign__bg-grid-cursor-wrap max-md:hidden [@media(hover:none)]:hidden motion-reduce:hidden">
          <div className="studio-grid-cursor" />
          <div className="adaptive-grid__glow" />
        </div>
      </div>
      <div className="hero-campaign__floor-stack" aria-hidden>
        <div className="hero-campaign__floor" />
        <div className="hero-campaign__floor-cursor studio-grid-cursor max-md:hidden [@media(hover:none)]:hidden motion-reduce:hidden" />
      </div>
      <div className="hero-campaign__stage">
        <div className="hero-copy">
          <p className="hero-kicker">
            Cambridge O Level Islamiyat · 2058
          </p>
          <h1 className="hero-title">
            <HeadlineReveal
              lines={[
                { text: "Sir Khurram", className: "hero-title__line" },
                { text: "Hussain", className: "hero-title__line" },
                { text: "O Level Islamiyat", className: "hero-title__line hero-title__line--accent" },
              ]}
            />
          </h1>
          <p className="hero-lede">
            10+ years teaching Cambridge Islamiyat at SKH and Veritas campuses, and online. Concept first, then sources, then written answers.
          </p>
          <div className="hero-actions">
            <Link href="/#register" className="btn btn-primary hero-btn-primary">
              Book free orientation class <span className="arrow">→</span>
            </Link>
            <Link href="/fees" className="btn hero-btn-secondary">
              Fees &amp; timings
            </Link>
          </div>
        </div>

        <HeroPortraitDesktop />

        <aside className="hero-rail">
          <p>
            <span>Teaching</span>
            10+ years
          </p>
          <p>
            <span>Classes</span>
            Sat &amp; Sun
          </p>
          <p>
            <span>First class</span>
            Free
          </p>
        </aside>
      </div>
    </section>
  );
}
