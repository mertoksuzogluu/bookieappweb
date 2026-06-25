"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SOLUTIONS } from "@/lib/brt/constants";
import { fadeUp, viewportOnce } from "@/lib/brt/animations";
import { SectionHeader, SystemBadge, AccentLine } from "./shared";
import { DeviceMockup } from "./mockups";

function SolutionWallItem({
  solution,
  reverse,
}: {
  solution: (typeof SOLUTIONS)[number];
  reverse?: boolean;
}) {
  return (
    <motion.article
      id={solution.anchor}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      className="brt-card overflow-hidden rounded-2xl"
      style={{
        borderColor: solution.accent.border,
        background: `linear-gradient(135deg, ${solution.accent.muted}, rgb(255 255 255 / 0.02))`,
      }}
    >
      <div
        className={`grid gap-8 p-6 md:p-8 lg:grid-cols-2 lg:items-center lg:gap-12 ${
          reverse ? "lg:[direction:rtl]" : ""
        }`}
      >
        <div className={reverse ? "lg:[direction:ltr]" : ""}>
          <SystemBadge>{solution.systemTag}</SystemBadge>
          <div className="mt-4">
            <AccentLine color={solution.accent.primary} />
          </div>
          <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] md:text-2xl">
            {solution.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-[var(--color-brt-text-secondary)] md:text-[15px]">
            {solution.description}
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {solution.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-[13px] text-[var(--color-brt-muted)]"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  style={{ color: solution.accent.primary }}
                  strokeWidth={2}
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className={`relative ${reverse ? "lg:[direction:ltr]" : ""}`}>
          <div className="relative rounded-xl border border-white/[0.08] bg-[rgb(5_7_13/0.5)] p-4 md:p-5">
            <div className="flex items-end justify-center gap-4 md:gap-6">
              {solution.images.map((img, i) => (
                <DeviceMockup
                  key={img.src}
                  src={img.src}
                  label={img.label}
                  alt={`${solution.title} ekran ${i + 1}`}
                  accent={solution.accent.primary}
                  size={i === 0 ? "md" : "sm"}
                  delay={0.1 + i * 0.05}
                  className={i === 1 ? "rotate-[4deg]" : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Solutions() {
  return (
    <section id="cozumler" className="brt-section">
      <div className="brt-container">
        <SectionHeader
          label="Çözümler"
          title="Her sektör için doğru dijital model."
          description="Aynı altyapı mantığını her sektöre birebir kopyalamıyoruz. Otellerde markaya özel uygulama, sosyal mekanlarda Bookie ekosistemi, sağlıkta ise merkezi randevu platformu modeli kullanıyoruz."
        />

        <div className="space-y-6 md:space-y-8">
          {SOLUTIONS.map((solution, index) => (
            <SolutionWallItem
              key={solution.id}
              solution={solution}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
