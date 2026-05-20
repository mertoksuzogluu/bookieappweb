import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { AppScreensShowcase } from "@/components/landing/AppScreensShowcase";

export const metadata: Metadata = {
  title: "Uygulama — Bookie App",
  description:
    "Bookie App ile premium mekânlarda rezervasyon, sadakat ve Bookie Pay.",
};

export default function UygulamaPage() {
  return (
    <>
      <PageBanner
        overline="Bookie App"
        title="Mobil deneyim"
        description="Keşfet, rezervasyon ve sadakat — tek uygulamada."
      />
      <section className="overflow-x-clip py-12 md:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <AppScreensShowcase />
        </div>
      </section>
    </>
  );
}
