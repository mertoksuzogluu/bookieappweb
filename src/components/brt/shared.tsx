"use client";

import { motion } from "framer-motion";
import { ImageIcon } from "lucide-react";
import { useState } from "react";
import { ACCENTS } from "@/lib/brt/constants";
import { fadeUp, viewportOnce } from "@/lib/brt/animations";

export function SectionHeader({
  label,
  title,
  description,
  align = "center",
  id,
}: {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
}) {
  const centered = align === "center";

  return (
    <motion.header
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      className={`mb-12 md:mb-14 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-xl"}`}
    >
      {label ? <p className="brt-label mb-3">{label}</p> : null}
      <h2 className="text-balance text-[1.75rem] font-semibold tracking-[-0.025em] text-[var(--color-brt-text)] md:text-[2.25rem] md:leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-[var(--color-brt-text-secondary)]">
          {description}
        </p>
      ) : null}
    </motion.header>
  );
}

export function ImagePlaceholder({
  src,
  alt,
  label,
  accent = ACCENTS.tech.primary,
  className = "",
}: {
  src: string;
  alt: string;
  label: string;
  accent?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover object-top ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full min-h-[120px] flex-col items-center justify-center gap-2 bg-[linear-gradient(165deg,rgb(255_255_255/0.05),rgb(255_255_255/0.02))] p-4 ${className}`}
    >
      <div
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10"
        style={{ color: accent }}
      >
        <ImageIcon className="h-4 w-4" strokeWidth={1.5} />
      </div>
      <p className="text-[10px] font-medium tracking-wide text-[var(--color-brt-muted)] uppercase">
        {label}
      </p>
    </div>
  );
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  className?: string;
}) {
  const sizes = size === "sm" ? "h-9 px-4 text-sm" : "h-11 px-5 text-sm";
  const styles =
    variant === "primary"
      ? "bg-[var(--color-brt-mahogany)] text-[var(--color-brt-ivory)] hover:bg-[var(--color-brt-mahogany-hover)] shadow-[0_4px_20px_-4px_rgb(167_29_23/0.45)]"
      : "border border-[var(--color-brt-gold)]/25 bg-transparent text-[var(--color-brt-text)] hover:border-[var(--color-brt-gold)]/45 hover:bg-[var(--color-brt-gold)]/8";

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${sizes} ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

export function SystemBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="brt-label inline-flex items-center rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1">
      {children}
    </span>
  );
}

export function NavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="text-[13px] text-[var(--color-brt-muted)] transition-colors hover:text-[var(--color-brt-text)]"
    >
      {children}
    </a>
  );
}

export function AccentLine({ color }: { color: string }) {
  return (
    <div
      className="h-px w-12 rounded-full"
      style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
    />
  );
}
