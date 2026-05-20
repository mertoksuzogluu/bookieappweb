import { APP_STORE_URL, COPY, ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { AppExperienceShowcase } from "./AppExperienceShowcase";

export function AppScreensShowcase() {
  return (
    <div className="space-y-12 md:space-y-16">
      <div className="relative overflow-hidden rounded-3xl border border-evergreen/10 bg-gradient-to-br from-evergreen/[0.06] via-ivory to-gold/10 px-6 py-10 text-center md:px-12 md:py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Bookie App
        </p>
        <h2 className="mt-3 font-serif text-2xl font-semibold text-evergreen md:text-4xl">
          Uygulamada yolculuk
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-charcoal/70 md:text-base">
          Keşfet, harita, rezervasyon ve sadakat — kaydırarak her adımı inceleyin.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href={APP_STORE_URL} variant="evergreen" external>
            Uygulamayı indir
          </Button>
          <Button href={ROUTES.partner} variant="outline">
            Partner ol
          </Button>
        </div>
      </div>

      <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-charcoal/60">
        {COPY.heroShort}
      </p>

      <AppExperienceShowcase />
    </div>
  );
}
