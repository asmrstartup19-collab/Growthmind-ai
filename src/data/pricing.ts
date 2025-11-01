export type PricingPlan = {
  name: string;
  price: string;
  priceDescription?: string;
  highlight?: boolean;
  features: string[];
  slug: string;
  description?: string;
  ctaText?: string;
  popular?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    slug: "starter",
    price: "$19.19",
    priceDescription: "per month",
    description: "Perfect for small businesses getting started with AI automation",
    features: [
      "Strategy workshop & roadmap",
      "Funnel audit + optimization plan",
      "1 automation workflow setup",
      "Basic analytics & reporting",
      "Email support (48h response)",
      "Monthly strategy review",
      "Up to 1,000 contacts",
      "Standard integrations",
    ],
    ctaText: "Get Started",
  },
  {
    name: "Growth",
    slug: "growth",
    price: "$50",
    priceDescription: "per month",
    highlight: true,
    popular: true,
    description: "Ideal for growing businesses ready to scale with AI",
    features: [
      "Everything in Starter",
      "+ Performance ad management",
      "+ 3 automation workflows",
      "+ CRO experiments & A/B testing",
      "+ Advanced analytics dashboard",
      "+ Priority support (24h response)",
      "+ Weekly strategy calls",
      "+ Up to 10,000 contacts",
      "+ Custom integrations",
      "+ Team training sessions",
    ],
    ctaText: "Start Growing",
  },
  {
    name: "Scale",
    slug: "scale",
    price: "$99.00",
    priceDescription: "per month",
    description: "Complete solution for enterprises with advanced needs",
    features: [
      "Everything in Growth",
      "+ YouTube automation system",
      "+ Affiliate program operations",
      "+ Custom analytics & BI",
      "+ Dedicated account manager",
      "+ 24/7 priority support",
      "+ Bi-weekly strategy calls",
      "+ Unlimited contacts",
      "+ White-glove onboarding",
      "+ Custom AI model training",
      "+ Advanced security features",
      "+ Multi-team collaboration",
    ],
    ctaText: "Scale Now",
  },
];



