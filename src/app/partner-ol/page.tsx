import type { Metadata } from "next";
import Image from "next/image";
import { PageBanner } from "@/components/layout/PageBanner";
import { PartnerForm } from "@/components/partner/PartnerForm";

export const metadata: Metadata = {
  title: "Partner Ol — Bookie App",
  description: "Restoran ve mekanınız için Bookie partner başvurusu.",
};

export default function PartnerOlPage() {
  return (
    <>
      <PageBanner
        overline="Bookie Partner"
        title="Mekanınızı Bookie ağına ekleyin"
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 md:px-8 lg:grid-cols-5 lg:gap-14 lg:px-10">
          <div className="lg:col-span-2">
            <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
                alt="Partner mekan"
                fill
                className="object-cover"
                sizes="400px"
              />
            </div>
            <ul className="space-y-3 text-sm text-charcoal/70">
              <li className="flex gap-2">
                <span className="text-evergreen">•</span>
                Rezervasyon yönetimi
              </li>
              <li className="flex gap-2">
                <span className="text-evergreen">•</span>
                Premium segment görünürlük
              </li>
              <li className="flex gap-2">
                <span className="text-evergreen">•</span>
                Operasyonel masa takibi
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <PartnerForm />
          </div>
        </div>
      </section>
    </>
  );
}
