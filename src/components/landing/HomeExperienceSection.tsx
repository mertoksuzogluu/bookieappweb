import Image from "next/image";
import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { COPY, ROUTES } from "@/lib/constants";

export function HomeExperienceSection() {
  return (
    <section className="px-5 py-12 md:px-8 md:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
          <AnimateIn>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[5/4]">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=900&fit=crop&q=85"
                alt="Premium dining"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-evergreen/20" />
            </div>
          </AnimateIn>

          <AnimateIn delay={100}>
            <GlassPanel variant="light" className="flex h-full flex-col justify-center p-7 md:p-9">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-gold">
                Bookie App
              </p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-evergreen">
                Rezervasyonun merkezinde
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
                {COPY.reservation}
              </p>
              <Link
                href={ROUTES.app}
                className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-evergreen hover:text-evergreen-mid"
              >
                Uygulamayı gör →
              </Link>
            </GlassPanel>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
