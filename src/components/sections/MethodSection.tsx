import Link from "next/link";
import { Draw } from "@/components/motion/Draw";
import { GlassCard } from "@/components/widgets";
import { MethodIllustration } from "@/components/widgets/method-illustrations";
import { METHOD_STEPS } from "@/lib/method";

export function MethodSection() {
  return (
    <section
      id="approach"
      className="section-anchor section-premium method-section section-premium--alt"
    >
      <div className="method-section__glow" aria-hidden />
      <div className="shell section-premium__shell">
        <div className="method-section__layout">
          <div className="method-section__intro">
            <div className="method-section__titles">
              <p className="widget-section-header__eyebrow">How he teaches</p>
              <h2 className="widget-section-header__title">
                Four movements.{" "}
                <span className="widget-section-header__title-gradient">One discipline.</span>
              </h2>
            </div>
            <div className="method-section__aside">
              <p className="widget-section-header__lede">
                Concept, source, structure, and practice. Every topic moves through the same four steps.
              </p>
              <Link href="/how-he-teaches" className="btn btn-ghost">
                How he teaches <span className="arrow">→</span>
              </Link>
            </div>
          </div>

          <ul className="method-section__steps">
            {METHOD_STEPS.map((step, i) => (
              <li key={step.id}>
                <GlassCard className="method-step-card" padding="md">
                  <Draw className="method-step-card__art" to={0.62 - i * 0.05}>
                    <MethodIllustration kind={step.illustration} />
                  </Draw>
                  <div className="method-step-card__marker">
                    <span className="method-step-card__dot" aria-hidden />
                    <span className="method-step-card__num">{step.n}</span>
                  </div>
                  <h3 className="method-step-card__title font-display">{step.title}</h3>
                  <p className="method-step-card__body">{step.body}</p>
                </GlassCard>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
