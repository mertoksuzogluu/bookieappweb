"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SOLUTIONS, type SolutionId } from "@/lib/brt/constants";
import { fadeUp, viewportOnce } from "@/lib/brt/animations";
import { SectionHeader, SystemBadge, AccentLine } from "./shared";
import { SectionShell } from "./SectionShell";
import { FeatureChip, StepProgressRail } from "./visuals";
import { SolutionShowcaseStage } from "./SolutionShowcaseStage";

function MobileSolutionWall({
  solution,
  reverse,
}: {
  solution: (typeof SOLUTIONS)[number];
  reverse?: boolean;
}) {
  return (
    <motion.article
      id={`${solution.anchor}-mobile`}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      className="brt-glow-border overflow-hidden rounded-2xl brt-glass"
      style={{
        borderColor: solution.accent.border,
        background: `linear-gradient(135deg, ${solution.accent.muted}, rgb(255 255 255 / 0.02))`,
      }}
    >
      <div
        className={`grid gap-8 p-6 md:p-8 ${
          reverse ? "md:[direction:rtl]" : ""
        }`}
      >
        <div className={reverse ? "md:[direction:ltr]" : ""}>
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
          <div className="mt-5 flex flex-wrap gap-2">
            {solution.features.slice(0, 4).map((feature) => (
              <FeatureChip key={feature} accent={solution.accent.primary}>
                {feature}
              </FeatureChip>
            ))}
          </div>
        </div>

        <div className={reverse ? "md:[direction:ltr]" : ""}>
          <SolutionShowcaseStage solution={solution} />
        </div>
      </div>
    </motion.article>
  );
}

function ScrollSolutionBlock({
  solution,
  index,
  isActive,
  blockRef,
}: {
  solution: (typeof SOLUTIONS)[number];
  index: number;
  isActive: boolean;
  blockRef: (el: HTMLElement | null) => void;
}) {
  return (
    <article
      ref={blockRef}
      id={solution.anchor}
      data-solution-id={solution.id}
      className="flex min-h-[70vh] flex-col justify-center py-12 lg:min-h-[80vh]"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
        className={`max-w-lg rounded-2xl border p-6 transition-all duration-500 lg:max-w-md xl:max-w-lg ${
          isActive
            ? "border-white/[0.12] bg-white/[0.04]"
            : "border-transparent bg-transparent opacity-35"
        }`}
        style={
          isActive
            ? {
                boxShadow: `0 24px 48px -32px ${solution.accent.primary}28`,
                borderColor: solution.accent.border,
              }
            : undefined
        }
      >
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

        <div className="mt-5 flex flex-wrap gap-2">
          {solution.features.map((feature) => (
            <FeatureChip key={feature} accent={solution.accent.primary}>
              {feature}
            </FeatureChip>
          ))}
        </div>

        <div
          className="mt-6 flex items-center gap-2 rounded-lg border border-white/[0.06] bg-black/20 px-3 py-2"
          style={{ borderColor: `${solution.accent.primary}22` }}
        >
          <div
            className="h-2 w-2 rounded-full"
            style={{
              background: solution.accent.primary,
              boxShadow: `0 0 8px ${solution.accent.primary}`,
            }}
          />
          <p className="brt-label" style={{ color: solution.accent.primary }}>
            {String(index + 1).padStart(2, "0")} · {solution.systemTag}
          </p>
        </div>
      </motion.div>
    </article>
  );
}

function StickyShowcasePanel({ activeId }: { activeId: SolutionId }) {
  return (
    <div className="relative mx-auto w-full max-w-[520px]" style={{ minHeight: 400 }}>
      {SOLUTIONS.map((solution) => {
        const visible = solution.id === activeId;
        return (
          <div
            key={solution.id}
            aria-hidden={!visible}
            className={`transition-all duration-500 ease-out ${
              visible
                ? "relative z-10 translate-y-0 opacity-100"
                : "pointer-events-none absolute inset-0 z-0 translate-y-2 opacity-0"
            }`}
          >
            <SolutionShowcaseStage solution={solution} />
          </div>
        );
      })}
    </div>
  );
}

function useScrollSpy(setActiveId: (id: SolutionId) => void) {
  const blockRefs = useRef<Partial<Record<SolutionId, HTMLElement | null>>>({});

  const setBlockRef = useCallback((id: SolutionId) => {
    return (el: HTMLElement | null) => {
      blockRefs.current[id] = el;
    };
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      const match = SOLUTIONS.find((s) => s.anchor === hash);
      if (match) setActiveId(match.id);
    };

    const updateActive = () => {
      if (window.innerWidth < 1024) return;

      const viewportCenter = window.innerHeight * 0.42;
      let closest: { id: SolutionId; distance: number } | null = null;

      for (const solution of SOLUTIONS) {
        const el = blockRefs.current[solution.id];
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.bottom < 80 || rect.top > window.innerHeight - 80) continue;

        const blockCenter = rect.top + rect.height / 2;
        const distance = Math.abs(blockCenter - viewportCenter);

        if (!closest || distance < closest.distance) {
          closest = { id: solution.id, distance };
        }
      }

      if (closest) setActiveId(closest.id);
    };

    updateActive();
    syncFromHash();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [setActiveId]);

  return setBlockRef;
}

export function SolutionsShowcase() {
  const [activeId, setActiveId] = useState<SolutionId>("hotel");
  const activeIndex = SOLUTIONS.findIndex((s) => s.id === activeId);
  const setBlockRef = useScrollSpy(setActiveId);

  const stepLabels = SOLUTIONS.map((s) =>
    s.id === "hotel" ? "Otel" : s.id === "bookie" ? "Bookie" : "Clinic Appointment",
  );

  const scrollToStep = (index: number) => {
    const solution = SOLUTIONS[index];
    if (!solution) return;
    setActiveId(solution.id);
    document.getElementById(solution.anchor)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <SectionShell id="cozumler" variant="mesh" accent="mixed">
      <SectionHeader
        label="Çözümler"
        title="Her sektör için doğru dijital model."
        description="Aynı altyapı mantığını her sektöre birebir kopyalamıyoruz. Otellerde markaya özel uygulama, sosyal mekanlarda Bookie ekosistemi, kliniklerde ise Clinic Appointment platformu modeli kullanıyoruz."
      />

      {/* Desktop: sol sticky mockup + sağ scroll metin */}
      <div className="hidden lg:grid lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div className="relative">
          <div className="sticky top-24 py-4">
            <StickyShowcasePanel activeId={activeId} />
          </div>
        </div>

        <div className="min-w-0">
          <StepProgressRail
            steps={stepLabels}
            activeIndex={activeIndex}
            onSelect={scrollToStep}
          />

          {SOLUTIONS.map((solution, index) => (
            <ScrollSolutionBlock
              key={solution.id}
              solution={solution}
              index={index}
              isActive={activeId === solution.id}
              blockRef={setBlockRef(solution.id)}
            />
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="space-y-6 md:space-y-8 lg:hidden">
        {SOLUTIONS.map((solution, index) => (
          <MobileSolutionWall
            key={solution.id}
            solution={solution}
            reverse={index % 2 === 1}
          />
        ))}
      </div>
    </SectionShell>
  );
}
