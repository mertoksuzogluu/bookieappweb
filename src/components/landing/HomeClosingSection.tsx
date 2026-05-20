import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BRAND, CLOSING_SECTION_IMAGE, COPY, ROUTES, TRUST_STATS } from "@/lib/constants";

const CATEGORIES = ["Restoran", "Beach club", "Rooftop", "Gece hayatı"] as const;

export function HomeClosingSection() {
  return (
    <section className="px-5 pb-16 pt-8 md:px-8 md:pb-20 md:pt-10 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <SectionHeader
          overline={BRAND.name}
          title="Seçilmiş mekân deneyimine hazır mısın?"
          align="center"
        />
        <p className="-mt-4 mx-auto mb-8 max-w-2xl text-center text-sm leading-relaxed text-charcoal/70 md:mb-10">
          Rezervasyonunu uygulamadan yap; istersen Bookie Pay ile ödeme
          ayrıcalığını kullan.
        </p>

        {/* Background image card — same pattern as PartnerCtaSection */}
        <div className="relative min-h-[22rem] overflow-hidden rounded-2xl shadow-[var(--shadow-premium)] md:min-h-[26rem]">
          <div className="absolute inset-0">
            <Image
              src={CLOSING_SECTION_IMAGE}
              alt=""
              fill
              className="object-cover object-center"
              sizes="(max-width: 1280px) 100vw, 1200px"
              priority
            />
            {/* Light wash — photo stays visible, especially on the left */}
            <div className="absolute inset-0 bg-ivory/45" />
            <div className="absolute inset-0 bg-gradient-to-r from-ivory/70 via-ivory/35 to-evergreen/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-ivory/50 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 grid gap-8 px-7 pb-7 pt-5 md:grid-cols-2 md:items-center md:px-10 md:pb-10 md:pt-6 lg:gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 max-w-md md:mb-8">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold">
                  Premium seçki
                </p>
                <p className="mt-3 font-serif text-[1.9rem] font-semibold leading-[1.08] tracking-tight text-evergreen drop-shadow-sm md:text-[2.35rem]">
                  {COPY.closingPunch}
                </p>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-charcoal/80">
                  {COPY.closingPunchSub}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {CATEGORIES.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-white/60 bg-white/80 px-3 py-1 text-xs font-medium text-evergreen shadow-sm backdrop-blur-sm"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href={ROUTES.app} variant="evergreen">
                  Uygulamayı keşfet
                </Button>
                <Button
                  href={ROUTES.partner}
                  variant="outline"
                  className="border-evergreen/30 bg-white/85 backdrop-blur-sm hover:bg-white"
                >
                  Partner başvurusu
                </Button>
              </div>
            </div>

            <div className="flex justify-center py-2">
              <PhoneMockup size="md" floating={false} />
            </div>
          </div>
        </div>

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
