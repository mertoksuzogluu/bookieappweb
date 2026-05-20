import type { Metadata } from "next";
import Image from "next/image";
import { PartnerForm } from "@/components/partner/PartnerForm";
import { PARTNER_BENEFITS, PARTNER_HERO_IMAGE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Partner Ol — Bookie App",
  description: "Restoran ve mekanınız için Bookie partner başvurusu.",
};

export default function PartnerOlPage() {
  return (
    <div className="bg-ivory">
      {/* Hero */}
      <section className="relative min-h-[min(42vh,420px)] overflow-hidden">
        <Image
          src={PARTNER_HERO_IMAGE}
          alt=""
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-evergreen/90 via-evergreen/75 to-evergreen/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-evergreen/40 via-transparent to-evergreen/20" />

        <div className="relative mx-auto flex min-h-[min(42vh,420px)] max-w-7xl flex-col justify-end px-5 pb-12 pt-24 md:px-8 md:pb-14 md:pt-28 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Bookie Partner
          </p>
          <h1 className="mt-3 max-w-xl font-serif text-3xl font-semibold leading-tight text-ivory md:text-4xl">
            Mekânınızı Bookie ağına ekleyin
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/80">
            Premium mekânlar için partner başvurusu.
          </p>
        </div>
      </section>

      {/* Form + benefits */}
      <section className="relative py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <aside className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[var(--shadow-elevated)] ring-1 ring-evergreen/10">
              <Image
                src={PARTNER_HERO_IMAGE}
                alt="Deniz kenarı restoran"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-evergreen/85 via-evergreen/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <p className="font-serif text-xl text-ivory md:text-2xl">
                  Seçilmiş mekânlar ağı
                </p>
                <p className="mt-2 text-sm text-ivory/75">
                  İstanbul ve Ege-Akdeniz hattındaki premium adresler.
                </p>
              </div>
            </div>

            <ul className="mt-8 space-y-4">
              {PARTNER_BENEFITS.map((item, i) => (
                <li
                  key={item.title}
                  className="flex gap-4 rounded-xl border border-evergreen/10 bg-white/60 p-4 backdrop-blur-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-evergreen font-serif text-sm font-semibold text-ivory">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-evergreen">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal/65">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          <div className="lg:col-span-7">
            <div className="mb-6 md:mb-8">
              <h2 className="font-serif text-2xl font-semibold text-evergreen md:text-3xl">
                Partner başvuru formu
              </h2>
              <p className="mt-2 text-sm text-charcoal/65">
                Zorunlu alanları doldurun; 1–2 iş günü içinde dönüş yapılır.
              </p>
            </div>
            <PartnerForm />
          </div>
        </div>
      </section>
    </div>
  );
}
