import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { BRAND, FOOTER_LINKS, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-evergreen text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <Logo variant="light" />
            <p className="mt-2 text-sm text-ivory/60">{BRAND.tagline}</p>
          </div>

          <nav className="flex flex-wrap gap-x-10 gap-y-4">
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-8 border-t border-ivory/10 pt-6 text-xs text-ivory/45">
          © {new Date().getFullYear()} {BRAND.name}
        </p>
      </div>
    </footer>
  );
}
