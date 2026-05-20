import Image from "next/image";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { COPY } from "@/lib/constants";

export function AppPreviewSection({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-8">
      <AnimateIn>
        <GlassPanel variant="light" className="p-7 md:p-9">
          {!hideHeader && (
            <>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-evergreen/70">
                Bookie App
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-evergreen">
                Mobil deneyim
              </h2>
            </>
          )}
          <p className={`text-sm leading-relaxed text-charcoal/70 ${hideHeader ? "" : "mt-4"}`}>
            {COPY.heroLead}
          </p>
          <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-xl">
            <Image
              src="/brand/card_examples.png"
              alt="Bookie arayüz örnekleri"
              fill
              className="object-cover object-top"
              sizes="50vw"
            />
          </div>
        </GlassPanel>
      </AnimateIn>

      <AnimateIn delay={100}>
        <div className="flex justify-center py-4 md:py-6">
          <PhoneMockup size="lg" />
        </div>
      </AnimateIn>
    </div>
  );
}
