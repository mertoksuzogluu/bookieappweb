import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/constants";

interface LogoProps {
  variant?: "light" | "dark";
  showWordmark?: boolean;
  className?: string;
}

export function Logo({
  variant = "dark",
  showWordmark = true,
  className = "",
}: LogoProps) {
  const textColor = variant === "light" ? "text-ivory" : "text-evergreen";

  return (
    <Link href="/" className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl md:h-10 md:w-10">
        <Image
          src="/brand/app_icon_evergreen_concept.png"
          alt={BRAND.name}
          fill
          className="object-cover"
          priority
        />
      </div>
      {showWordmark && (
        <span
          className={`font-serif text-xl font-semibold tracking-tight md:text-2xl ${textColor}`}
        >
          {BRAND.name}
        </span>
      )}
    </Link>
  );
}
