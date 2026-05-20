import { AnimateIn } from "@/components/ui/AnimateIn";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { COPY } from "@/lib/constants";

export function StorySection() {
  return (
    <section className="px-5 py-12 md:px-8 md:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <AnimateIn className="mb-8">
          <h2 className="font-serif text-2xl font-semibold text-evergreen md:text-3xl">
            İki adım, tek deneyim
          </h2>
          <p className="mt-2 text-sm text-charcoal/55">
            Rezervasyon önce · Ödeme isteğe bağlı
          </p>
        </AnimateIn>

        <div className="grid gap-5 md:grid-cols-2">
          <AnimateIn delay={60}>
            <GlassPanel variant="light" className="flex h-full min-h-[220px] flex-col p-7 md:p-8">
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-gold">
                01 — Rezervasyon
              </span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-evergreen">
                Önce mekân, sonra masa
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/70">
                {COPY.reservation}
              </p>
            </GlassPanel>
          </AnimateIn>

          <AnimateIn delay={120}>
            <GlassPanel variant="light" className="flex h-full min-h-[220px] flex-col p-7 md:p-8">
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-evergreen/60">
                02 — İsteğe bağlı
              </span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-evergreen">
                Bookie Pay
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/70">
                {COPY.bookiePay}
              </p>
              <span className="mt-4 inline-flex w-fit rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium text-evergreen">
                İndirim fırsatları
              </span>
            </GlassPanel>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
