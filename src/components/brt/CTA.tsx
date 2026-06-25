"use client";

import { ACCENTS, BRT } from "@/lib/brt/constants";
import { Button } from "./shared";
import { SectionShell } from "./SectionShell";
import { FeatureChip } from "./visuals";

export function CTA() {
  return (
    <SectionShell id="iletisim" className="!pb-20 !pt-0" variant="mesh" accent="tech">
      <div className="brt-glow-border relative overflow-hidden rounded-3xl brt-glass px-6 py-14 text-center md:px-12 md:py-16">
        <div className="pointer-events-none absolute inset-0 brt-aurora opacity-70" />
        <div className="pointer-events-none absolute inset-0 brt-dot-pattern opacity-40" />

        <div className="relative mx-auto max-w-2xl">
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            <FeatureChip accent={ACCENTS.hotel.primary}>Otel</FeatureChip>
            <FeatureChip accent={ACCENTS.bookie.primary}>Bookie</FeatureChip>
            <FeatureChip accent={ACCENTS.clinic.primary}>Clinic Appointment</FeatureChip>
          </div>

          <h2 className="text-balance text-2xl font-semibold tracking-[-0.025em] md:text-3xl">
            Sektörünüze uygun rezervasyon altyapısını birlikte tasarlayalım.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--color-brt-text-secondary)] md:text-[15px]">
            Oteliniz, mekanınız veya kliniğiniz için özel uygulama, rezervasyon
            ekosistemi ya da randevu platformu geliştirmek istiyorsanız bizimle iletişime
            geçin.
          </p>

          <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-black/20 px-4 py-2 text-xs text-[var(--color-brt-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {BRT.email}
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={`mailto:${BRT.email}`}>İletişime Geç</Button>
            <Button href="#cozumler" variant="secondary">
              Çözümleri Gör
            </Button>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
