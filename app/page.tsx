import { ContactSection } from "@/sections/contact-section";
import { FaqSection } from "@/sections/faq-section";
import { Footer } from "@/sections/footer";
import { HeroSection } from "@/sections/hero-section";
import { InfoGridSection } from "@/sections/info-grid-section";
import { OrbitShowcaseSection } from "@/sections/orbit-showcase-section";
import { TestimonialsSection } from "@/sections/testimonials-section";
import { TrustBarSection } from "@/sections/trust-bar-section";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <HeroSection />
      <OrbitShowcaseSection />
      <InfoGridSection />
      <TestimonialsSection />
      <TrustBarSection />
      <ContactSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
