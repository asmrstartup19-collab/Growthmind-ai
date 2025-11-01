import { pricingPlans as plans } from "@/data/pricing";
import Link from "next/link";

export default function PricingPlans() {
  return (
    <section id="pricing" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">
            Transparent Pricing
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Built to start fast and scale with you. No hidden fees, no surprises.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.slug}
              className={`relative overflow-hidden rounded-2xl border p-8 transition-all duration-300 ${
                p.highlight || p.popular
                  ? "border-accent/50 bg-surface shadow-xl shadow-accent/10 scale-105"
                  : "border-border bg-surface/50 hover:border-accent/30 hover:bg-surface/70"
              }`}
            >
              {(p.highlight || p.popular) && (
                <div className="absolute right-0 top-0">
                  <div className="bg-accent text-black px-4 py-1 text-xs font-bold rounded-bl-lg">
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{p.name}</h3>
                {p.description && (
                  <p className="text-sm text-foreground/70 mb-4">{p.description}</p>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-accent">{p.price}</span>
                  {p.priceDescription && (
                    <span className="text-foreground/60 text-sm">{p.priceDescription}</span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8 min-h-[300px]">
                {p.features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-accent flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-border">
                <Link
                  href="/auth"
                  className={`w-full inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 ${
                    p.highlight || p.popular
                      ? "bg-accent text-black hover:opacity-90 shadow-lg shadow-accent/25"
                      : "bg-surface border border-border text-foreground hover:bg-muted hover:border-accent/30"
                  }`}
                >
                  {p.ctaText || "Get Started"}
                </Link>
              </div>

              {(p.highlight || p.popular) && (
                <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full blur-2xl opacity-20 bg-accent" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-foreground/60 mb-4">
            Need a custom solution? Enterprise pricing available for larger teams.
          </p>
          <Link
            href="/auth"
            className="inline-flex items-center gap-2 text-accent hover:underline font-medium"
          >
            Contact Sales
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}


