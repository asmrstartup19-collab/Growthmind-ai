import Hero from "@/components/Hero";
import Services from "@/components/Services";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import CaseStudies from "@/components/CaseStudies";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import PricingPlans from "@/components/PricingPlans";

export default function Home() {
  return (
    <div className="font-sans">
      <Hero />
      <Services />
      <TestimonialCarousel />
      <CaseStudies />
      <PricingPlans />
      <CTA />
      <Footer />
    </div>
  );
}
