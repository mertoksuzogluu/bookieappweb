import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BRAND, ROUTES, TRUST_STATS } from "@/lib/constants";

const CATEGORIES = ["Restoran", "Beach club", "Rooftop", "Gece hayatı"] as const;

export function HomeClosingSection() {
  return (
    <section className="px-5 pb-16 pt-8 md:px-8 md:pb-20 md:pt-10 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <SectionHeader
          overline={BRAND.name}
          title="Seçilmiş mekân deneyimine hazır mısın?"
        />
        <p className="-mt-4 mb-8 max-w-2xl text-sm leading-relaxed text-charcoal/70 md:mb-10">
          Rezervasyonunu uygulamadan yap; istersen Bookie Pay ile ödeme
          ayrıcalığını kullan.
        </p>

        <GlassPanel
          variant="light"
          className="grid gap-8 p-7 md:grid-cols-2 md:items-center md:p-10 lg:gap-12"
        >
          <div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-evergreen/15 bg-evergreen/5 px-3 py-1 text-xs font-medium text-evergreen"
                >
                  {cat}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={ROUTES.app} variant="evergreen">
                Uygulamayı keşfet
              </Button>
              <Button href={ROUTES.partner} variant="outline">
                Partner başvurusu
              </Button>
            </div>
          </div>

          <div className="flex justify-center py-2">
            <PhoneMockup size="md" floating={false} />
          </div>
        </GlassPanel>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {TRUST_STATS.map((stat) => (
            <GlassPanel
              key={stat.label}
              variant="light"
              className="px-4 py-5 text-center md:text-left"
            >
              <p className="font-serif text-lg font-semibold text-evergreen md:text-xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-charcoal/60 md:text-sm">{stat.label}</p>
            </GlassPanel>
          ))}
        </div>

        <GlassPanel
          variant="evergreen"
          className="flex flex-col items-center justify-between gap-6 px-6 py-8 text-center md:flex-row md:text-left"
        >
          <div>
            <p className="font-serif text-xl text-ivory md:text-2xl">{BRAND.tagline}</p>
            <p className="mt-2 text-sm text-ivory/65">
              Sorularınız için{" "}
              <Link href="#" className="text-gold underline-offset-4 hover:underline">
                iletişime geçin
              </Link>
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-ivory/70 md:justify-end">
            <Link href={ROUTES.howItWorks} className="hover:text-ivory">
              Nasıl çalışır
            </Link>
            <Link href={ROUTES.app} className="hover:text-ivory">
              Uygulama
            </Link>
            <Link href={ROUTES.partner} className="hover:text-ivory">
              Partner ol
            </Link>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}
