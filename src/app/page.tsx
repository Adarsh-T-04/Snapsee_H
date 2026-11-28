import { Hero } from "@/components/home/Hero";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { BrandIdentitySection } from "@/components/home/BrandIdentitySection";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F5F0E7]">
      {/* 2. Hero Section */}
      <Hero />

      {/* 3. Featured Projects Grid */}
      <FeaturedWork />

      {/* 4. Brand Identity Section with Floating Design Cards */}
      <BrandIdentitySection />

      {/* 5. About Section with Studio Photograph */}
      <AboutSection />

      {/* 6. Services Section (Brand Identity, Web Design, Product Design, Motion Design) */}
      <ServicesSection />

      {/* 7. Testimonials with Elegant Minimal Quotation */}
      <TestimonialsSection />
    </div>
  );
}
