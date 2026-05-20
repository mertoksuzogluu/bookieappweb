import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { ROUTES } from "@/lib/constants";

export function PartnerCtaSection() {
  return (
    <section className="px-5 py-12 md:px-8 md:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&h=700&fit=crop&q=80"
                alt="Partner mekan"
                fill
                className="object-cover"
                sizes="1200px"
              />
              <div className="absolute inset-0 bg-evergreen/70" />
            </div>
            <GlassPanel
              variant="dark"
              className="relative grid gap-6 p-7 md:grid-cols-[1fr_auto] md:items-center md:gap-10 md:p-10"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-gold">
                  Mekanlar için
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-ivory">
                  Bookie partneri olun
                </h2>
                <p className="mt-2 max-w-md text-sm text-ivory/75">
                  Restoran veya mekanınızı Bookie ağına eklemek için başvurun.
                </p>
              </div>
              <Button href={ROUTES.partner} variant="primary" className="w-full md:w-auto">
                Başvuru formu
              </Button>
            </GlassPanel>
        </div>
      </div>
    </section>
  );
}
