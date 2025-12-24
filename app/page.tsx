import { GlassmorphismNav } from "@/components/glassmorphism-nav";
import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import Aurora from "@/components/Aurora";
import { CompanyStatsSection } from "@/components/company-stats-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { AURORA_COLORS } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black overflow-hidden">
      <main className="min-h-screen relative overflow-hidden">
        <div className="fixed inset-0 w-full h-full">
          <Aurora
            colorStops={AURORA_COLORS}
            amplitude={1.2}
            blend={0.6}
            speed={0.8}
          />
        </div>
        <div className="relative z-10">
          <GlassmorphismNav />
          <HeroSection />
          <ServicesSection />
          <CompanyStatsSection />
          <CTASection />
          <Footer />
        </div>
      </main>
    </div>
  );
}
