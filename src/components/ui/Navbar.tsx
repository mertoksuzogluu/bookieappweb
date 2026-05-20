"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { APP_STORE_URL, NAV_LINKS, ROUTES } from "@/lib/constants";
import { Button } from "./Button";
import { Logo } from "./Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === ROUTES.home ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ivory/10 bg-evergreen shadow-[0_4px_24px_-4px_rgba(4,42,43,0.4)]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-8 lg:px-10">
        <Logo variant="light" />

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-ivory/15 text-ivory"
                    : "text-ivory/75 hover:bg-ivory/10 hover:text-ivory"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 sm:flex">
          <Button
            href={APP_STORE_URL}
            variant="primary"
            external
            className="!min-h-[40px] !px-5 !py-2 !text-sm"
          >
            Uygulamayı indir
          </Button>
          <Button
            href={ROUTES.partner}
            variant="outline-light"
            className="!min-h-[40px] !py-2 !text-sm"
          >
            Partner ol
          </Button>
        </div>

        <button
          type="button"
          aria-label="Menü"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ivory md:hidden"
          onClick={() => setOpen(!open)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            {open ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-ivory/10 bg-evergreen px-5 pb-6 md:hidden">
          <ul className="flex flex-col gap-0.5 pt-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block rounded-lg px-3 py-3 text-base font-medium ${
                    isActive(link.href)
                      ? "bg-ivory/15 text-ivory"
                      : "text-ivory/80 hover:bg-ivory/10"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2">
            <Button href={APP_STORE_URL} variant="primary" external className="w-full">
              Uygulamayı indir
            </Button>
            <Button href={ROUTES.partner} variant="outline-light" className="w-full">
              Partner ol
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
