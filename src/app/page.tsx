import { HeroSection } from "@/components/home/hero-section";
import { CategoriesGrid } from "@/components/home/categories-grid";
import { BestSellers } from "@/components/home/best-sellers";
import { DeliveryBanner } from "@/components/home/delivery-banner";
import { CtaSection } from "@/components/home/cta-section";
import { LocationSection } from "@/components/home/location-section";
import { Testimonials } from "@/components/home/testimonials";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesGrid />
      <BestSellers />
      <DeliveryBanner />
      <CtaSection />
      <LocationSection />
      <Testimonials />
    </>
  );
}
