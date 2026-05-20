import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { AppPreviewSection } from "@/components/landing/AppPreviewSection";

export const metadata: Metadata = {
  title: "Uygulama — Bookie App",
  description:
    "Bookie App ile premium mekânlarda rezervasyon. İsteğe bağlı Bookie Pay ile indirim fırsatları.",
};

export default function UygulamaPage() {
  return (
    <>
      <PageBanner overline="Bookie App" title="Mobil deneyim" />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <AppPreviewSection hideHeader />
        </div>
      </section>
    </>
  );
}
