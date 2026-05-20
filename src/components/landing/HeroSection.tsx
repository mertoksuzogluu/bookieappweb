import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { COPY, ROUTES } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="relative px-5 pb-10 pt-20 md:px-8 md:pb-14 md:pt-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-6 lg:grid-cols-[1.22fr_0.78fr] lg:gap-6 xl:grid-cols-[1.32fr_0.68fr]">
          <GlassPanel variant="light" className="p-7 md:p-9 lg:pr-12 xl:pr-14">
            <p className="hero-enter hero-enter-delay-1 text-xs font-medium uppercase tracking-[0.14em] text-evergreen/75">
              Bookie App
            </p>
            <h1 className="hero-enter hero-enter-delay-2 mt-3 font-serif text-[1.85rem] font-semibold leading-[1.12] text-evergreen md:text-4xl">
              Premium mekânda rezervasyon, senin ritminde.
            </h1>
            <p className="hero-enter hero-enter-delay-3 mt-4 text-[0.95rem] leading-relaxed text-charcoal/70 md:text-base">
              {COPY.heroLead}
            </p>
            <p className="hero-enter hero-enter-delay-4 mt-2 text-sm text-evergreen/65">
              {COPY.heroShort}
            </p>
            <div className="hero-enter hero-enter-delay-4 mt-7 flex flex-wrap gap-3">
              <Button href={ROUTES.app} variant="evergreen">
                Uygulamayı keşfet
              </Button>
              <Button href={ROUTES.partner} variant="outline">
                Partner ol
              </Button>
            </div>
          </GlassPanel>

          <div className="hero-enter hero-enter-delay-3 flex justify-center py-4 lg:justify-end lg:py-6">
            <PhoneMockup size="lg" floating />
          </div>
        </div>
      </div>
    </section>
  );
}
