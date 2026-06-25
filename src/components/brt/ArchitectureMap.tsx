"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ACCENTS,
  ARCHITECTURE_MODULES,
  ARCHITECTURE_PRODUCTS,
  MODULE_TO_PRODUCTS,
  type SolutionId,
} from "@/lib/brt/constants";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/brt/animations";
import { SectionHeader } from "./shared";
import { SectionShell } from "./SectionShell";
import { FeatureChip } from "./visuals";

const MODULE_Y = [72, 132, 192, 252, 312, 372];
const PRODUCT_Y = [120, 220, 320];
const CORE_X = 28;
const PRODUCT_X = 72;

function buildPaths(activeModule: string | null) {
  return ARCHITECTURE_MODULES.flatMap((mod, mi) => {
    const targets = MODULE_TO_PRODUCTS[mod.id] ?? [];
    return targets.map((productId) => {
      const pi = ARCHITECTURE_PRODUCTS.findIndex((p) => p.id === productId);
      if (pi === -1) return null;
      const y1 = MODULE_Y[mi];
      const y2 = PRODUCT_Y[pi];
      const active = activeModule === mod.id;
      return {
        key: `${mod.id}-${productId}`,
        d: `M ${CORE_X} ${y1} C ${CORE_X + 18} ${y1}, ${PRODUCT_X - 18} ${y2}, ${PRODUCT_X} ${y2}`,
        active,
        productId,
        moduleId: mod.id,
      };
    }).filter(Boolean);
  }) as {
    key: string;
    d: string;
    active: boolean;
    productId: SolutionId;
    moduleId: string;
  }[];
}

export function ArchitectureMap() {
  const [hoveredModule, setHoveredModule] = useState<string | null>(null);
  const [hoveredProduct, setHoveredProduct] = useState<SolutionId | null>(null);

  const activeModule =
    hoveredModule ??
    (hoveredProduct
      ? (Object.entries(MODULE_TO_PRODUCTS).find(([, ids]) =>
          ids.includes(hoveredProduct),
        )?.[0] ?? null)
      : null);

  const paths = useMemo(() => buildPaths(activeModule), [activeModule]);

  const litProducts = useMemo(() => {
    if (hoveredProduct) return new Set([hoveredProduct]);
    if (activeModule) return new Set(MODULE_TO_PRODUCTS[activeModule] ?? []);
    return new Set<SolutionId>();
  }, [activeModule, hoveredProduct]);

  return (
    <SectionShell id="mimari" variant="grid" accent="tech" bordered>
        <SectionHeader
          label="Ürün Mimarisi"
          title="Ortak altyapı, sektöre özel ürün katmanları."
          description="Rezervasyon motoru, randevu mantığı, CRM ve bildirim sistemleri BDT çekirdeğinde birleşir; otel, Bookie ve Clinic Appointment ürünleri bu modüller üzerine inşa edilir."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="brt-glow-border overflow-hidden rounded-2xl brt-glass"
        >
          <div className="grid gap-8 p-6 md:p-8 lg:grid-cols-[1fr_minmax(0,1.15fr)] lg:items-center">
            <motion.div variants={fadeUp} className="relative min-h-[420px]">
              <svg
                viewBox="0 0 100 440"
                className="absolute inset-0 h-full w-full"
                aria-hidden
              >
                {paths.map((path) => (
                  <motion.path
                    key={path.key}
                    d={path.d}
                    fill="none"
                    strokeWidth={path.active ? 0.55 : 0.35}
                    stroke={
                      path.active
                        ? "url(#archGlow)"
                        : "rgb(255 255 255 / 0.12)"
                    }
                    initial={{ pathLength: 0, opacity: 0.35 }}
                    whileInView={{ pathLength: 1, opacity: path.active ? 1 : 0.35 }}
                    transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
                  />
                ))}
                <defs>
                  <linearGradient id="archGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={ACCENTS.tech.primary} />
                    <stop offset="50%" stopColor={ACCENTS.hotel.primary} />
                    <stop offset="100%" stopColor={ACCENTS.bookie.primary} />
                  </linearGradient>
                </defs>
              </svg>

              <div className="relative grid h-full grid-cols-2 gap-4">
                <div className="flex flex-col justify-between py-2">
                  <p className="brt-label mb-2 text-[10px]">BDT Core</p>
                  {ARCHITECTURE_MODULES.map((mod) => {
                    const isActive = activeModule === mod.id;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onMouseEnter={() => setHoveredModule(mod.id)}
                        onMouseLeave={() => setHoveredModule(null)}
                        className={`rounded-lg border px-2.5 py-2 text-left text-[11px] font-medium transition-all duration-300 md:text-xs ${
                          isActive
                            ? "border-white/20 bg-white/[0.08] text-white shadow-[0_0_24px_-8px_rgb(21_107_110/0.45)]"
                            : "border-white/[0.08] bg-white/[0.02] text-[var(--color-brt-muted)] hover:border-white/15 hover:text-[var(--color-brt-text-secondary)]"
                        }`}
                      >
                        {mod.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col justify-around py-6">
                  <p className="brt-label mb-1 text-[10px]">Product Layer</p>
                  {ARCHITECTURE_PRODUCTS.map((product) => {
                    const lit = litProducts.has(product.id);
                    return (
                      <button
                        key={product.id}
                        type="button"
                        onMouseEnter={() => setHoveredProduct(product.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                        className="rounded-xl border px-3 py-3 text-left transition-all duration-300"
                        style={{
                          borderColor: lit ? product.accent.border : "rgb(255 255 255 / 0.08)",
                          background: lit
                            ? product.accent.muted
                            : "rgb(255 255 255 / 0.02)",
                          boxShadow: lit
                            ? `0 0 32px -12px ${product.accent.primary}`
                            : undefined,
                        }}
                      >
                        <span
                          className="block text-[11px] font-semibold md:text-xs"
                          style={{ color: lit ? product.accent.primary : undefined }}
                        >
                          {product.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-4">
              <div className="brt-glow-border rounded-xl brt-glass p-4">
                <p className="brt-label mb-2">Modüler yaklaşım</p>
                <p className="text-sm leading-7 text-[var(--color-brt-text-secondary)]">
                  Her ürün aynı çekirdek modülleri paylaşır; sektöre özel UX, veri modeli
                  ve panel akışları ürün katmanında ayrışır.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <FeatureChip accent={ACCENTS.tech.primary}>Shared Core</FeatureChip>
                  <FeatureChip accent={ACCENTS.hotel.primary}>Custom UX</FeatureChip>
                  <FeatureChip accent={ACCENTS.clinic.primary}>Vertical Panel</FeatureChip>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { label: "Reservation Engine", detail: "Otel & Bookie", accent: ACCENTS.hotel.primary },
                  { label: "Appointment Logic", detail: "Klinik randevu", accent: ACCENTS.clinic.primary },
                  { label: "CRM Layer", detail: "3 dikey veri", accent: ACCENTS.bookie.primary },
                  { label: "Admin + Analytics", detail: "Operasyon paneli", accent: ACCENTS.tech.primary },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="brt-card-shine rounded-lg border border-white/[0.06] bg-[rgb(0_0_0/0.2)] px-3 py-3"
                  >
                    <div
                      className="mb-2 h-1 w-8 rounded-full"
                      style={{ background: item.accent }}
                    />
                    <p className="text-xs font-medium text-[var(--color-brt-text)]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--color-brt-muted)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
    </SectionShell>
  );
}
