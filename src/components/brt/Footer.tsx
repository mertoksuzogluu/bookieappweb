"use client";

import { BRT, FOOTER_LINKS } from "@/lib/brt/constants";
import { NavLink } from "./shared";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-12">
      <div className="brt-container grid gap-8 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-sm font-medium">{BRT.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-7 text-[var(--color-brt-muted)]">
            Rezervasyon, randevu ve CRM odaklı dijital ürünler geliştiriyoruz.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
          {FOOTER_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <p className="brt-container mt-8 text-xs text-[var(--color-brt-muted)]">
        © {new Date().getFullYear()} {BRT.name}
      </p>
    </footer>
  );
}
