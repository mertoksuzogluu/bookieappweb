"use client";

import { motion } from "framer-motion";
import { WHY_US_CARDS } from "@/lib/brt/constants";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/brt/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "./shared";
import { SectionShell } from "./SectionShell";
import { FeatureChip, MiniChartBars, StatPill } from "./visuals";

function CardVisual({
  visual,
  accent,
}: {
  visual?: "chart" | "crm";
  accent: string;
}) {
  if (visual === "chart") {
    return (
      <div className="hidden rounded-xl border border-white/[0.06] bg-black/25 p-3 sm:block lg:min-w-[140px]">
        <MiniChartBars accent={accent} />
        <div className="mt-2 flex justify-between text-[9px] text-[var(--color-brt-muted)]">
          <span>Pzt</span>
          <span>Cmt</span>
        </div>
      </div>
    );
  }

  if (visual === "crm") {
    return (
      <div className="hidden space-y-2 sm:block lg:min-w-[140px]">
        {["Misafir", "Müşteri", "Hasta"].map((row, i) => (
          <div
            key={row}
            className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-black/20 px-2 py-1.5"
          >
            <div
              className="h-6 w-6 rounded-full"
              style={{ background: `${accent}33` }}
            />
            <div className="flex-1">
              <div className="h-1 w-full rounded bg-white/10" />
            </div>
            <span className="text-[9px]" style={{ color: accent }}>
              {["92%", "78%", "85%"][i]}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return null;
}

export function WhyUs() {
  const reduced = useReducedMotion();

  return (
    <SectionShell variant="aurora" accent="mixed" bordered>
      <SectionHeader
        label="Yetkinlik"
        title="Sadece yazılım değil, rezervasyon deneyimi tasarlıyoruz."
        description="Odak noktamız rezervasyon, randevu ve CRM süreçleri olduğu için farklı sektörlerdeki müşteri kabul akışlarını daha hızlı anlayıp daha doğru dijital ürünlere dönüştürüyoruz."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {WHY_US_CARDS.map((card) => {
          const Icon = card.icon;
          return (
          <motion.div
            key={card.title}
            variants={fadeUp}
            whileHover={reduced ? undefined : { y: -3 }}
            className={`brt-glow-border brt-card-shine group relative overflow-hidden rounded-2xl brt-glass brt-card-hover p-5 ${card.span}`}
          >
            <div
              className="brt-accent-orb -right-6 -top-6 h-24 w-24 opacity-60 transition-opacity group-hover:opacity-100"
              style={{ background: `${card.accent}18` }}
            />

            <div
              className={`relative flex gap-4 ${card.visual ? "flex-col sm:flex-row sm:items-start sm:justify-between" : ""}`}
            >
              <div className="min-w-0 flex-1">
                <div
                  className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08]"
                  style={{ background: `${card.accent}15` }}
                >
                  <Icon className="h-4 w-4" style={{ color: card.accent }} strokeWidth={1.5} />
                </div>

                <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{card.title}</h3>

                {card.stat ? (
                  <div className="mt-3 max-w-[140px]">
                    <StatPill
                      label={card.stat.label}
                      value={card.stat.value}
                      accent={card.accent}
                    />
                  </div>
                ) : null}

                <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--color-brt-muted)]">
                  {card.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {card.chips.map((chip) => (
                    <FeatureChip key={chip} accent={card.accent}>
                      {chip}
                    </FeatureChip>
                  ))}
                </div>
              </div>

              <CardVisual visual={card.visual} accent={card.accent} />
            </div>
          </motion.div>
          );
        })}
      </motion.div>
    </SectionShell>
  );
}
