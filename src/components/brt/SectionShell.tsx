"use client";

import type { ReactNode } from "react";

type ShellVariant = "default" | "elevated" | "mesh" | "aurora" | "grid";
type ShellAccent = "tech" | "hotel" | "bookie" | "clinic" | "mixed";

const accentGlow: Record<ShellAccent, string> = {
  tech: "rgb(21 107 110 / 0.12)",
  hotel: "rgb(200 164 93 / 0.1)",
  bookie: "rgb(167 29 23 / 0.1)",
  clinic: "rgb(21 107 110 / 0.1)",
  mixed:
    "rgb(200 164 93 / 0.07), rgb(167 29 23 / 0.06) 40%, rgb(21 107 110 / 0.06) 70%, rgb(4 42 43 / 0.08)",
};

export function SectionShell({
  children,
  id,
  className = "",
  variant = "default",
  accent = "tech",
  bordered = false,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  variant?: ShellVariant;
  accent?: ShellAccent;
  bordered?: boolean;
}) {
  const glow =
    accent === "mixed"
      ? accentGlow.mixed
      : accentGlow[accent];

  return (
    <section
      id={id}
      className={`brt-section relative overflow-x-clip ${bordered ? "border-t border-white/[0.06]" : ""} ${className}`}
    >
      {variant === "grid" ? (
        <div className="pointer-events-none absolute inset-0 brt-grid-bg opacity-50" />
      ) : null}

      {variant === "elevated" || variant === "mesh" || variant === "aurora" ? (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              variant === "elevated"
                ? `linear-gradient(180deg, rgb(13 74 76 / 0.95) 0%, rgb(4 42 43 / 0.6) 100%)`
                : undefined,
          }}
        />
      ) : null}

      {variant === "mesh" || variant === "aurora" ? (
        <>
          <div
            className="pointer-events-none absolute -left-[20%] top-[10%] h-[420px] w-[420px] rounded-full blur-[100px]"
            style={{ background: glow }}
          />
          <div
            className="pointer-events-none absolute -right-[15%] bottom-[5%] h-[360px] w-[360px] rounded-full blur-[90px]"
            style={{
              background:
                accent === "mixed"
                  ? "rgb(200 164 93 / 0.08)"
                  : glow.replace("0.12", "0.06").replace("0.1", "0.05"),
            }}
          />
        </>
      ) : null}

      {variant === "aurora" ? (
        <div className="pointer-events-none absolute inset-0 brt-aurora opacity-60" />
      ) : null}

      <div className="pointer-events-none absolute inset-0 brt-noise opacity-[0.35]" />

      {variant === "elevated" ? (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      ) : null}

      <div className="brt-container relative">{children}</div>
    </section>
  );
}
