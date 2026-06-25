"use client";

import { ACCENTS, SOLUTIONS } from "@/lib/brt/constants";

export function FeatureChip({
  children,
  accent = ACCENTS.tech.primary,
}: {
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <span
      className="inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium text-[var(--color-brt-text-secondary)]"
      style={{
        borderColor: `${accent}33`,
        background: `${accent}12`,
      }}
    >
      {children}
    </span>
  );
}

export function StatPill({
  label,
  value,
  accent = ACCENTS.tech.primary,
}: {
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-black/20 px-3 py-2">
      <p className="text-[10px] uppercase tracking-wider text-[var(--color-brt-muted)]">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold" style={{ color: accent }}>
        {value}
      </p>
    </div>
  );
}

export function MiniProductUI({
  variant,
  accent,
}: {
  variant: "hotel" | "bookie" | "clinic";
  accent: string;
}) {
  if (variant === "bookie") {
    return (
      <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.06] bg-[rgb(0_0_0/0.25)] p-3">
        <div className="mb-3 flex items-center justify-between">
          <div className="h-2 w-16 rounded bg-white/10" />
          <div
            className="rounded-full px-2 py-0.5 text-[9px] font-semibold"
            style={{ background: `${accent}22`, color: accent }}
          >
            LIVE
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {["19:00", "20:30", "22:00"].map((time) => (
            <div
              key={time}
              className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-2 text-center"
            >
              <p className="text-[10px] font-medium text-[var(--color-brt-text)]">{time}</p>
              <div
                className="mx-auto mt-1 h-1 w-6 rounded-full"
                style={{ background: accent }}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-1">
          {[72, 48, 88].map((w) => (
            <div
              key={w}
              className="h-1 rounded-full bg-white/10"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === "clinic") {
    return (
      <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.06] bg-[rgb(0_0_0/0.25)] p-3">
        <div className="mb-2 flex gap-2">
          {["Pzt", "Sal", "Çar"].map((d, i) => (
            <div
              key={d}
              className={`flex-1 rounded-md py-1.5 text-center text-[10px] ${
                i === 1
                  ? "font-semibold text-white"
                  : "text-[var(--color-brt-muted)]"
              }`}
              style={i === 1 ? { background: `${accent}22`, color: accent } : undefined}
            >
              {d}
            </div>
          ))}
        </div>
        {[1, 2].map((row) => (
          <div
            key={row}
            className="mb-1.5 flex items-center gap-2 rounded-md bg-white/[0.03] px-2 py-1.5"
          >
            <div
              className="h-7 w-7 shrink-0 rounded-full"
              style={{ background: `${accent}18` }}
            />
            <div className="min-w-0 flex-1">
              <div className="h-1.5 w-2/3 rounded bg-white/10" />
              <div className="mt-1 h-1 w-1/3 rounded bg-white/[0.06]" />
            </div>
            <div
              className="shrink-0 rounded px-1.5 py-0.5 text-[9px]"
              style={{ background: `${accent}25`, color: accent }}
            >
              14:30
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.06] bg-[rgb(0_0_0/0.25)] p-3">
      <div className="mb-3 flex gap-2">
        <div
          className="h-8 w-8 rounded-lg"
          style={{ background: `${accent}20` }}
        />
        <div className="flex-1 space-y-1.5 pt-1">
          <div className="h-1.5 w-3/4 rounded bg-white/10" />
          <div className="h-1 w-1/2 rounded bg-white/[0.06]" />
        </div>
      </div>
      {["Spa", "Restoran", "Aktivite"].map((item) => (
        <div
          key={item}
          className="mb-1.5 flex items-center justify-between rounded-md bg-white/[0.03] px-2 py-1.5"
        >
          <span className="text-[10px] text-[var(--color-brt-text-secondary)]">
            {item}
          </span>
          <span
            className="rounded px-1.5 py-0.5 text-[9px] font-medium"
            style={{ background: `${accent}20`, color: accent }}
          >
            Rezerve
          </span>
        </div>
      ))}
    </div>
  );
}

export function MiniChartBars({ accent = ACCENTS.tech.primary }: { accent?: string }) {
  const heights = [38, 62, 48, 78, 55, 70];
  return (
    <div className="flex h-20 items-end gap-1.5 px-1">
      {heights.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm"
          style={{
            height: `${h}%`,
            background: `linear-gradient(to top, ${accent}55, ${accent}18)`,
          }}
        />
      ))}
    </div>
  );
}

export function StepProgressRail({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: string[];
  activeIndex: number;
  onSelect?: (index: number) => void;
}) {
  return (
    <div className="mb-8 flex flex-wrap gap-2 lg:flex-col lg:gap-3">
      {steps.map((label, i) => {
        const active = i === activeIndex;
        const solution = SOLUTIONS[i];
        const accent = solution?.accent.primary ?? ACCENTS.tech.primary;

        return (
          <button
            key={label}
            type="button"
            onClick={() => onSelect?.(i)}
            className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-left transition-all duration-300 ${
              active
                ? "border-white/15 bg-white/[0.06]"
                : "border-transparent bg-transparent opacity-40 hover:opacity-70"
            }`}
          >
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold"
              style={{
                background: active ? `${accent}22` : "rgb(250 249 241 / 0.06)",
                color: active ? accent : undefined,
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-xs font-medium">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
