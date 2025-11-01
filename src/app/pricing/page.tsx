import { Metadata } from "next";
import Footer from "@/components/Footer";
import PricingPlans from "@/components/PricingPlans";

export const metadata: Metadata = {
  title: "Pricing - GrowthMind AI",
  description: "Choose the perfect plan for your business",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">
            Pricing Plans
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Choose the plan that fits your business needs
          </p>
        </div>
        <PricingPlans />
        <div className="mt-20 text-center">
          <p className="text-foreground/70 mb-4">
            Need a custom solution? Contact us for enterprise pricing.
          </p>
          <a
            href="/auth"
            className="inline-block bg-accent text-black px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Get Started
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
}

