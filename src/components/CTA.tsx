import Link from "next/link";

export default function CTA() {
  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[color:var(--surface)]/50 p-10 sm:p-14 text-center">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-25" style={{ background: "radial-gradient(closest-side, #ffd300, transparent)" }} />
            <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-3xl opacity-20" style={{ background: "radial-gradient(closest-side, #89a1ff, transparent)" }} />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3 py-1 text-xs text-white/70">
            <span>Limited slots this month</span>
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">Book Your Strategy Session</h2>
          <p className="mt-3 text-white/75 max-w-2xl mx-auto">Tell us your goals. We’ll map the fastest path to results with AI-driven growth systems.</p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="#start" className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium bg-[color:var(--accent)] text-black hover:opacity-90 transition">
              Start Here
            </Link>
            <Link href="#pricing" className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium border border-white/15 text-white/90 hover:border-white/30 transition">
              View Pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}


