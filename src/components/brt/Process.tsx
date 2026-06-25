"use client";

import { motion } from "framer-motion";
import { ACCENTS, PROCESS_STEPS } from "@/lib/brt/constants";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/brt/animations";
import { SectionHeader } from "./shared";
import { SectionShell } from "./SectionShell";

export function Process() {
  return (
    <SectionShell variant="grid" accent="tech">
      <SectionHeader label="Süreç" title="Fikirden çalışan ürüne kadar net süreç." />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="relative mx-auto max-w-5xl"
      >
        <div
          className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[2.75rem] hidden h-px md:block"
          aria-hidden
        >
          <div className="h-full w-full bg-gradient-to-r from-transparent via-[var(--color-brt-gold)]/35 to-transparent" />
        </div>

        <ol className="grid gap-4 md:grid-cols-4 md:gap-3">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
            <motion.li key={step.step} variants={fadeUp} className="relative">
              <div className="brt-glow-border group h-full overflow-hidden rounded-2xl brt-glass brt-card-hover p-5 md:p-6">
                <div
                  className="brt-accent-orb -right-4 -top-4 h-20 w-20 opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ background: ACCENTS.tech.muted }}
                />

                <div className="relative">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[var(--color-brt-bg-card)] shadow-[0_0_24px_-8px_rgb(21_107_110/0.35)]">
                      <Icon
                        className="h-[18px] w-[18px] text-[var(--color-brt-gold)]"
                        strokeWidth={1.5}
                      />
                    </div>
                    <span
                      className="text-2xl font-semibold tracking-tight text-white/[0.06]"
                      aria-hidden
                    >
                      {step.step}
                    </span>
                  </div>

                  <span className="brt-label mb-2 block text-[var(--color-brt-gold-soft)]">
                    Adım {step.step}
                  </span>
                  <h3 className="text-sm font-semibold tracking-[-0.01em] md:text-[15px]">
                    {step.title}
                  </h3>

                  <div className="mt-3 h-px w-full bg-gradient-to-r from-white/10 to-transparent" />

                  <p className="mt-3 line-clamp-3 text-[13px] leading-6 text-[var(--color-brt-muted)]">
                    {step.description}
                  </p>

                  <div className="mt-4 flex gap-1">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-1 flex-1 rounded-full"
                        style={{
                          background:
                            i <= index
                              ? "rgb(200 164 93 / 0.55)"
                              : "rgb(250 249 241 / 0.08)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.li>
            );
          })}
        </ol>
      </motion.div>
    </SectionShell>
  );
}
