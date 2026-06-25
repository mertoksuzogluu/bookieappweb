"use client";

import { motion } from "framer-motion";
import { ACCENTS, BRT, HERO_BADGES } from "@/lib/brt/constants";
import { fadeUp, staggerContainer } from "@/lib/brt/animations";
import { Button, SystemBadge } from "./shared";
import { ProductScene } from "./mockups";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[5.5rem] pb-16 md:pt-28 md:pb-20">
      <div className="pointer-events-none absolute inset-0 brt-grid-bg opacity-30" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_70%_0%,rgb(200_164_93/0.1),transparent_55%)]" />

      <div className="brt-container relative grid items-center gap-14 lg:grid-cols-2 lg:gap-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-xl"
        >
          <motion.div variants={fadeUp}>
            <SystemBadge>{BRT.tagline}</SystemBadge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-5 text-balance text-[2rem] font-semibold leading-[1.12] tracking-[-0.03em] md:text-[2.75rem] lg:text-[3rem]"
          >
            <span className="bg-gradient-to-r from-[var(--color-brt-text)] to-[var(--color-brt-text-secondary)] bg-clip-text text-transparent">
              Rezervasyon
            </span>
            , randevu ve CRM süreçleri için dijital ürünler geliştiriyoruz.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-lg text-base leading-7 text-[var(--color-brt-text-secondary)]"
          >
            {BRT.name} olarak oteller için markaya özel misafir deneyimi uygulamaları,
            sosyal mekanlar için Bookie rezervasyon ekosistemi ve klinikler için
            Clinic Appointment platformları geliştiriyoruz.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href="#cozumler">Çözümleri İncele</Button>
            <Button href="#iletisim" variant="secondary">
              İletişime Geç
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-2">
            {HERO_BADGES.map((badge) => (
              <span
                key={badge}
                className="rounded-md brt-glass-subtle px-2.5 py-1 text-[11px] text-[var(--color-brt-muted)]"
              >
                {badge}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <ProductScene
          phoneLeft={{
            src: "/images/bookie-demo-1.png",
            label: "bookie-demo-1.png",
            alt: "Bookie uygulama",
            accent: ACCENTS.bookie.primary,
          }}
          phoneRight={{
            src: "/images/hotel-app-demo-1.png",
            label: "hotel-app-demo-1.png",
            alt: "Otel uygulama",
            accent: ACCENTS.hotel.primary,
          }}
        />
      </div>
    </section>
  );
}
