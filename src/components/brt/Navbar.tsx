"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BRT, NAV_LINKS } from "@/lib/brt/constants";
import { Button, NavLink } from "./shared";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "brt-glass border-b border-white/[0.08]" : "bg-transparent"
        }`}
      >
        <div className="brt-container flex h-[4.25rem] items-center justify-between">
          <a href="#" className="text-sm font-medium tracking-[-0.01em] text-[var(--color-brt-text)]">
            {BRT.name}
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href="#iletisim" size="sm">
              İletişime Geç
            </Button>
          </div>

          <button
            type="button"
            aria-label="Menü"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 lg:hidden"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <button
              type="button"
              aria-label="Kapat"
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}
              className="absolute right-0 top-0 flex h-full w-[min(88vw,320px)] flex-col border-l border-white/10 bg-[var(--color-brt-bg-elevated)] p-5"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-medium">{BRT.shortName}</span>
                <button type="button" aria-label="Kapat" onClick={() => setOpen(false)}>
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <NavLink key={link.href} href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-auto pt-6">
                <Button href="#iletisim" className="w-full justify-center">
                  İletişime Geç
                </Button>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
