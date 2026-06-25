"use client";

import type { SolutionId } from "@/lib/brt/constants";
import { SOLUTIONS } from "@/lib/brt/constants";
import { DeviceMockup } from "./mockups";
import { FeatureChip, MiniProductUI } from "./visuals";

type Solution = (typeof SOLUTIONS)[number];

const labels: Record<SolutionId, string> = {
  hotel: "Otel",
  bookie: "Bookie",
  clinic: "Clinic Appointment",
};

function ClinicStageContent({ solution }: { solution: Solution }) {
  const Icon = solution.icon;

  return (
    <div className="relative flex flex-col items-center justify-center py-6">
      <div
        className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border"
        style={{
          borderColor: solution.accent.border,
          background: solution.accent.muted,
        }}
      >
        <Icon className="h-7 w-7" style={{ color: solution.accent.primary }} strokeWidth={1.5} />
      </div>

      <div className="w-full max-w-[320px]">
        <MiniProductUI variant="clinic" accent={solution.accent.primary} />
      </div>

      <p className="mt-6 max-w-sm text-center text-sm leading-7 text-[var(--color-brt-text-secondary)]">
        Klinik randevu akışları için uygulama ve panel altyapısı — görsel materyal olmadan
        ürün mimarisini ve operasyon modelini sunuyoruz.
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {solution.features.slice(0, 4).map((feature) => (
          <FeatureChip key={feature} accent={solution.accent.primary}>
            {feature}
          </FeatureChip>
        ))}
      </div>
    </div>
  );
}

export function SolutionShowcaseStage({ solution }: { solution: Solution }) {
  const isClinic = solution.id === "clinic";

  return (
    <div
      className="brt-glow-border relative w-full overflow-hidden rounded-[1.75rem] border p-5 sm:p-6"
      style={{
        borderColor: solution.accent.border,
        background: `linear-gradient(160deg, ${solution.accent.muted}, rgb(4 42 43 / 0.85))`,
        boxShadow: `0 40px 80px -40px ${solution.accent.primary}40, inset 0 1px 0 rgb(250 249 241 / 0.08)`,
        minHeight: isClinic ? "460px" : "380px",
      }}
    >
      <div className="pointer-events-none absolute inset-0 brt-grid-bg opacity-40" />
      <div className="pointer-events-none absolute inset-0 brt-dot-pattern opacity-30" />
      <div
        className="pointer-events-none absolute -left-16 top-1/3 h-56 w-56 rounded-full blur-[90px]"
        style={{ background: solution.accent.muted }}
      />
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full blur-[80px]"
        style={{ background: `${solution.accent.primary}22` }}
      />

      <div className="relative mb-5">
        <p className="brt-label" style={{ color: solution.accent.primary }}>
          {labels[solution.id]} · Product Overview
        </p>
        <p className="mt-1 text-sm font-medium text-[var(--color-brt-text)]">
          {solution.systemTag}
        </p>
      </div>

      {isClinic ? (
        <ClinicStageContent solution={solution} />
      ) : (
        <>
          <div className="relative mx-auto flex items-end justify-center gap-4 py-2 sm:gap-6">
            <DeviceMockup
              src={solution.images[0].src}
              label={solution.images[0].label}
              alt={`${solution.title} mobil 1`}
              accent={solution.accent.primary}
              size="md"
              interactive
              skipEntrance
            />
            <DeviceMockup
              src={solution.images[1].src}
              label={solution.images[1].label}
              alt={`${solution.title} mobil 2`}
              accent={solution.accent.primary}
              size="sm"
              interactive
              skipEntrance
              className="rotate-[4deg] sm:mb-3"
            />
          </div>

          <div className="relative mt-4 flex flex-wrap justify-center gap-2">
            {["Mobil App", "CRM"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border px-2.5 py-1 text-[10px] font-medium"
                style={{
                  borderColor: `${solution.accent.primary}33`,
                  color: solution.accent.primary,
                  background: `${solution.accent.primary}14`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
