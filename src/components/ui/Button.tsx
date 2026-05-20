import Link from "next/link";
import { type ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "evergreen"
  | "secondary"
  | "ghost"
  | "outline"
  | "outline-light";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  external?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-mahogany text-ivory hover:bg-mahogany-hover shadow-[0_4px_20px_-4px_rgba(167,29,23,0.45)]",
  evergreen:
    "bg-evergreen text-ivory hover:bg-evergreen-mid shadow-[0_4px_20px_-4px_rgba(4,42,43,0.35)]",
  secondary:
    "bg-evergreen-tint text-evergreen hover:bg-[#d4e8e8] border border-evergreen/15",
  ghost: "bg-transparent text-ivory hover:bg-ivory/10",
  outline:
    "bg-transparent text-evergreen border-2 border-evergreen/25 hover:border-evergreen hover:bg-evergreen/5",
  "outline-light":
    "bg-transparent text-ivory border border-ivory/35 hover:bg-ivory/10 hover:border-ivory/55",
};

export function Button({
  children,
  href,
  variant = "evergreen",
  className = "",
  onClick,
  type = "button",
  external = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-200 min-h-[48px]";

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
