"use client";

import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { ScrollProgress } from "./ScrollProgress";
import { ProductStrip } from "./ProductStrip";
import { ArchitectureMap } from "./ArchitectureMap";
import { SolutionsShowcase } from "./SolutionsShowcase";
import { Process } from "./Process";
import { WhyUs } from "./WhyUs";
import { CTA } from "./CTA";
import { Footer } from "./Footer";

export function BRTLandingPage() {
  return (
    <div className="brt-page min-h-screen text-[var(--color-brt-text)]">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <ProductStrip />
        <ArchitectureMap />
        <SolutionsShowcase />
        <Process />
        <WhyUs />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
