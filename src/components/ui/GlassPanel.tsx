import { type ReactNode } from "react";

type GlassVariant = "light" | "dark" | "evergreen";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  variant?: GlassVariant;
}

const variants: Record<GlassVariant, string> = {
  light:
    "border-white/40 bg-white/25 shadow-[0_8px_32px_-8px_rgba(4,42,43,0.12)] backdrop-blur-xl",
  dark:
    "border-white/15 bg-evergreen/40 shadow-[0_8px_40px_-12px_rgba(4,42,43,0.35)] backdrop-blur-xl",
  evergreen:
    "border-evergreen-light/30 bg-evergreen/55 shadow-[0_12px_48px_-16px_rgba(4,42,43,0.4)] backdrop-blur-2xl",
};

export function GlassPanel({
  children,
  className = "",
  variant = "light",
}: GlassPanelProps) {
  return (
    <div className={`rounded-2xl border ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
}
