import { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Features - GrowthMind AI",
  description: "Discover our powerful features for AI marketing and automation",
};

export const dynamic = "force-dynamic";

export default function FeaturesPage() {
  const features = [
    {
      title: "AI-Powered Automation",
      description: "Automate your marketing workflows with intelligent AI that learns and adapts to your business needs.",
      icon: "🤖",
    },
    {
      title: "Advanced Analytics",
      description: "Get deep insights into your marketing performance with real-time analytics and reporting.",
      icon: "📊",
    },
    {
      title: "Multi-Channel Integration",
      description: "Connect and manage all your marketing channels from one centralized platform.",
      icon: "🔗",
    },
    {
      title: "Custom Workflows",
      description: "Build custom automation workflows tailored to your specific business requirements.",
      icon: "⚙️",
    },
    {
      title: "Team Collaboration",
      description: "Work seamlessly with your team with built-in collaboration tools and permissions.",
      icon: "👥",
    },
    {
      title: "24/7 Support",
      description: "Get help whenever you need it with our round-the-clock customer support team.",
      icon: "💬",
    },
    {
      title: "SEO Optimization",
      description: "Boost your search engine rankings with our advanced SEO tools and recommendations.",
      icon: "🔍",
    },
    {
      title: "Email Marketing",
      description: "Create and send beautiful, responsive email campaigns that drive engagement.",
      icon: "📧",
    },
    {
      title: "Social Media Management",
      description: "Schedule, publish, and analyze your social media content across all platforms.",
      icon: "📱",
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">
            Powerful Features
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Everything you need to grow your business with AI-powered marketing automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-surface border border-border rounded-lg p-6 hover:border-accent/50 transition-colors"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-foreground/70">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-foreground/70 mb-8">
            Join thousands of businesses using GrowthMind AI to automate their marketing
          </p>
          <a
            href="/auth"
            className="inline-block bg-accent text-black px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Start Free Trial
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
}

