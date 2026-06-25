"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PRODUCT_STRIP } from "@/lib/brt/constants";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/brt/animations";
import { SectionHeader, AccentLine } from "./shared";
import { SectionShell } from "./SectionShell";
import { FeatureChip, MiniProductUI, StatPill } from "./visuals";

export function ProductStrip() {
  return (
    <SectionShell variant="mesh" accent="mixed" bordered className="!py-14 md:!py-16">
      <SectionHeader
        align="left"
        title="Üç farklı dikeyde aynı uzmanlık: rezervasyon, randevu ve CRM."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="grid gap-4 md:grid-cols-3"
      >
        {PRODUCT_STRIP.map((item) => {
          const Icon = item.icon;
          return (
          <motion.article
            key={item.id}
            variants={fadeUp}
            className="brt-glow-border brt-card-shine group relative overflow-hidden rounded-2xl brt-glass brt-card-hover p-5 md:p-6"
            style={{ borderColor: item.accent.border }}
          >
            <div
              className="brt-accent-orb -right-8 -top-8 h-32 w-32 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: item.accent.muted }}
            />

            <div className="relative">
              <div className="mb-4 flex items-center justify-between">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08]"
                  style={{ background: item.accent.muted }}
                >
                  <Icon
                    className="h-5 w-5"
                    style={{ color: item.accent.primary }}
                    strokeWidth={1.5}
                  />
                </div>
                <span className="brt-label" style={{ color: item.accent.primary }}>
                  {item.tag}
                </span>
              </div>

              <AccentLine color={item.accent.primary} />
              <h3 className="mt-4 text-base font-semibold tracking-[-0.01em]">
                {item.title}
              </h3>

              <MiniProductUI variant={item.id} accent={item.accent.primary} />

              <div className="mt-4 grid grid-cols-2 gap-2">
                <StatPill
                  label="Platform"
                  value="App + Panel"
                  accent={item.accent.primary}
                />
                <StatPill label="Model" value="B2B SaaS" accent={item.accent.primary} />
              </div>

              <p className="mt-4 line-clamp-2 text-sm leading-6 text-[var(--color-brt-muted)]">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <FeatureChip accent={item.accent.primary}>CRM</FeatureChip>
                <FeatureChip accent={item.accent.primary}>Rezervasyon</FeatureChip>
              </div>

              <a
                href={`#${item.id === "hotel" ? "otel" : item.id === "bookie" ? "bookie" : "klinik"}`}
                className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[var(--color-brt-text-secondary)] transition-colors hover:text-white"
              >
                İncele
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.article>
          );
        })}
      </motion.div>
    </SectionShell>
  );
}
