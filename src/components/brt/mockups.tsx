"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { mockupReveal, hoverLift } from "@/lib/brt/animations";
import { ACCENTS } from "@/lib/brt/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ImagePlaceholder } from "./shared";

export function DeviceMockup({
  src,
  label,
  alt,
  accent = ACCENTS.tech.primary,
  className = "",
  delay = 0,
  size = "md",
  interactive = false,
  skipEntrance = false,
}: {
  src: string;
  label: string;
  alt: string;
  accent?: string;
  className?: string;
  delay?: number;
  size?: "sm" | "md";
  interactive?: boolean;
  skipEntrance?: boolean;
}) {
  const reduced = useReducedMotion();
  const width = size === "sm" ? "w-[140px]" : "w-[158px]";

  return (
    <motion.div
      initial={skipEntrance ? false : "hidden"}
      animate="visible"
      variants={mockupReveal}
      transition={{ delay: skipEntrance ? 0 : delay, duration: reduced || skipEntrance ? 0 : 0.55 }}
      whileHover={interactive && !reduced ? { y: -6, rotate: -1.5 } : undefined}
      className={`relative ${className}`}
    >
      <div
        className={`relative mx-auto ${width} rounded-[1.45rem] brt-glass-subtle p-[5px] shadow-[0_24px_48px_-20px_rgb(0_0_0/0.75)]`}
        style={{
          boxShadow: interactive
            ? `0 28px 56px -24px rgb(0 0 0 / 0.8), 0 0 0 1px ${accent}22`
            : undefined,
        }}
      >
        <div className="absolute left-1/2 top-[7px] z-10 h-[3px] w-10 -translate-x-1/2 rounded-full bg-black/60" />
        <div className="aspect-[9/19.2] overflow-hidden rounded-[1.15rem] bg-[var(--color-brt-evergreen-mid)]">
          <ImagePlaceholder src={src} alt={alt} label={label} accent={accent} />
        </div>
      </div>
    </motion.div>
  );
}

export function DashboardMockup({
  src,
  label,
  alt,
  accent = ACCENTS.tech.primary,
  className = "",
  delay = 0,
  interactive = false,
  skipEntrance = false,
}: {
  src: string;
  label: string;
  alt: string;
  accent?: string;
  className?: string;
  delay?: number;
  interactive?: boolean;
  skipEntrance?: boolean;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={skipEntrance ? false : "hidden"}
      animate="visible"
      variants={mockupReveal}
      transition={{ delay: skipEntrance ? 0 : delay, duration: reduced || skipEntrance ? 0 : 0.55 }}
      whileHover={interactive && !reduced ? hoverLift : undefined}
      className={`relative ${className}`}
    >
      <div className="brt-glow-border overflow-hidden rounded-xl brt-glass shadow-[0_32px_64px_-28px_rgb(0_0_0/0.8)]">
        <div className="flex items-center gap-2 border-b border-white/[0.08] px-3 py-2.5">
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <div className="mx-auto h-4 w-32 max-w-[40%] rounded bg-white/[0.05]" />
        </div>
        <div className="aspect-[16/10] w-full min-w-0">
          <ImagePlaceholder src={src} alt={alt} label={label} accent={accent} />
        </div>
      </div>
    </motion.div>
  );
}

export function ProductScene({
  phoneLeft,
  phoneRight,
  className = "",
}: {
  phoneLeft: { src: string; label: string; alt: string; accent: string };
  phoneRight: { src: string; label: string; alt: string; accent: string };
  className?: string;
}) {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 22,
  });
  const sy = useSpring(useTransform(my, [-0.5, 0.5], [-6, 6]), {
    stiffness: 120,
    damping: 22,
  });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative ${className}`}
    >
      <div className="brt-glow-border relative mx-auto max-w-[420px] rounded-3xl brt-glass px-6 py-10 md:max-w-none md:px-10 md:py-12">
        <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_50%_50%,rgb(200_164_93/0.1),transparent_60%)]" />
        <div className="relative flex items-end justify-center gap-5 md:gap-8">
          <DeviceMockup
            src={phoneLeft.src}
            label={phoneLeft.label}
            alt={phoneLeft.alt}
            accent={phoneLeft.accent}
            delay={0.1}
            interactive
          />
          <DeviceMockup
            src={phoneRight.src}
            label={phoneRight.label}
            alt={phoneRight.alt}
            accent={phoneRight.accent}
            delay={0.2}
            size="sm"
            interactive
            className="rotate-[4deg] md:mb-2"
          />
        </div>
      </div>
    </motion.div>
  );
}
