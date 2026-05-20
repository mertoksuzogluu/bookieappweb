import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { StorySection } from "@/components/landing/StorySection";

export const metadata: Metadata = {
  title: "Nasıl Çalışır — Bookie App",
  description:
    "Bookie App rezervasyon akışı. İsteğe bağlı Bookie Pay ile indirim fırsatları.",
};

export default function NasilCalisirPage() {
  return (
    <>
      <PageBanner overline="Bookie App" title="Nasıl çalışır" />
      <div className="bg-gradient-to-b from-evergreen-tint/30 to-ivory">
        <StorySection />
        <HowItWorksSection />
      </div>
    </>
  );
}
