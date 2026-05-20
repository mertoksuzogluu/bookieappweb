"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { APP_SCREENS } from "@/lib/constants";

const PHONE_W = 260;

function phoneHeight(aspect: number) {
  return Math.round(PHONE_W * aspect);
}

export function AppExperienceShowcase() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const idx = nodes.indexOf(visible[0].target as HTMLElement);
          if (idx >= 0) setActive(idx);
        }
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: [0.2, 0.45, 0.7] }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-evergreen/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 top-1/3 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
        aria-hidden
      />

      <div className="relative lg:grid lg:grid-cols-[1fr_auto] lg:gap-14 xl:gap-20">
        {/* Scroll story — left */}
        <div className="relative lg:pr-4">
          <div
            className="absolute left-3 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-evergreen/25 to-transparent lg:block"
            aria-hidden
          />

          <div className="space-y-0">
            {APP_SCREENS.map((screen, index) => {
              const isActive = active === index;
              return (
                <article
                  key={screen.src}
                  ref={(el) => {
                    stepRefs.current[index] = el;
                  }}
                  className="flex min-h-[min(72vh,620px)] snap-start items-center py-10 lg:min-h-[85vh] lg:py-16"
                >
                  <div
                    className={`relative w-full rounded-2xl border px-6 py-8 transition-all duration-500 md:px-8 md:py-10 lg:ml-8 ${
                      isActive
                        ? "border-evergreen/20 bg-white/70 shadow-[var(--shadow-premium)] backdrop-blur-md"
                        : "border-transparent bg-transparent opacity-55"
                    }`}
                  >
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full font-serif text-sm font-semibold transition-colors duration-300 ${
                        isActive
                          ? "bg-evergreen text-ivory"
                          : "bg-evergreen/10 text-evergreen/50"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
                      Adım {index + 1}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-evergreen md:text-3xl">
                      {screen.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/70 md:text-base">
                      {screen.description}
                    </p>

                    {/* Mobile phone inline */}
                    <div className="mt-8 flex justify-center lg:hidden">
                      <PhoneFrame
                        src={screen.src}
                        title={screen.title}
                        aspect={screen.aspect}
                        visible
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Sticky phone — desktop */}
        <div className="hidden lg:block">
          <div className="sticky top-28 flex flex-col items-center pt-8">
            <div className="relative">
              {APP_SCREENS.map((screen, index) => (
                <div
                  key={screen.src}
                  className={`transition-all duration-700 ease-out ${
                    active === index
                      ? "relative opacity-100"
                      : "pointer-events-none absolute inset-0 opacity-0 scale-[0.96]"
                  }`}
                >
                  <PhoneFrame
                    src={screen.src}
                    title={screen.title}
                    aspect={screen.aspect}
                    visible={active === index}
                    glow
                  />
                </div>
              ))}
            </div>

            {/* Progress pills */}
            <div className="mt-8 flex gap-2">
              {APP_SCREENS.map((screen, index) => (
                <button
                  key={screen.src}
                  type="button"
                  aria-label={`${screen.title} ekranı`}
                  aria-current={active === index ? "step" : undefined}
                  onClick={() =>
                    stepRefs.current[index]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    })
                  }
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active === index
                      ? "w-8 bg-evergreen"
                      : "w-2 bg-evergreen/25 hover:bg-evergreen/40"
                  }`}
                />
              ))}
            </div>

            <p className="mt-4 text-center text-xs text-charcoal/45">
              Kaydırarak keşfet
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneFrame({
  src,
  title,
  aspect,
  visible,
  glow = false,
}: {
  src: string;
  title: string;
  aspect: number;
  visible: boolean;
  glow?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2.25rem] ring-1 ring-evergreen/15 transition-shadow duration-500 ${
        glow && visible
          ? "shadow-[0_32px_64px_-20px_rgba(4,42,43,0.45),0_0_0_1px_rgba(4,42,43,0.06)]"
          : "shadow-[0_24px_48px_-16px_rgba(4,42,43,0.3)]"
      }`}
      style={{ width: PHONE_W, height: phoneHeight(aspect) }}
    >
      <Image
        src={src}
        alt={`Bookie App — ${title}`}
        fill
        className="object-cover object-top"
        sizes={`${PHONE_W}px`}
        priority={title === "Keşfet"}
      />
    </div>
  );
}
