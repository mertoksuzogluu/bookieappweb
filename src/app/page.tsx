import { HeroSection } from "@/components/landing/HeroSection";
import { HomeBackdrop } from "@/components/landing/HomeBackdrop";
import { ImageMarquee } from "@/components/landing/ImageMarquee";
import { StorySection } from "@/components/landing/StorySection";
import { VenuePreviewSection } from "@/components/landing/VenuePreviewSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { HomeExperienceSection } from "@/components/landing/HomeExperienceSection";
import { PartnerCtaSection } from "@/components/landing/PartnerCtaSection";
import { HomeClosingSection } from "@/components/landing/HomeClosingSection";

export default function HomePage() {
  return (
    <HomeBackdrop>
      <HeroSection />
      <ImageMarquee />
      <StorySection />
      <VenuePreviewSection />
      <HowItWorksSection />
      <HomeExperienceSection />
      <PartnerCtaSection />
      <HomeClosingSection />
    </HomeBackdrop>
  );
}
