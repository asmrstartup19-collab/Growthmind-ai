"use client";

import Link from "next/link";
import { TbDatabaseImport, TbRobot, TbSparkles } from "react-icons/tb";
import { useEffect, useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("revealed")),
      { threshold: 0.2 }
    );
    node.querySelectorAll<HTMLElement>(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={containerRef} className="relative overflow-hidden pt-24 pb-24 sm:pt-28 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full blur-3xl opacity-25" style={{ background: "radial-gradient(closest-side, #ffd300, transparent)" }} />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-20" style={{ background: "radial-gradient(closest-side, #89a1ff, transparent)" }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,211,0,0.06),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.05),transparent_35%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3 py-1 text-xs text-white/70">
              <span>Founded by Shlok Chauhan</span>
            </div>
            <h1 className="reveal mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight">
              Accelerate Growth with AI Marketing & Automation
            </h1>
            <p className="reveal mt-4 max-w-2xl text-base sm:text-lg text-white/80">
              We build AI-driven systems that attract, convert, and retain customers — from automated funnels and content to performance marketing.
            </p>
            <div className="reveal mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="#contact" className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium bg-[color:var(--accent)] text-black hover:opacity-90 transition">
                Get Started
              </Link>
              <Link href="#services" className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium border border-white/15 hover:border-white/30 text-white/90 transition">
                Explore Services
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border-2 border-border bg-surface backdrop-blur-sm p-6 shadow-lg">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/10 via-transparent to-accent/5" />
              <div className="relative">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">AI Capabilities</h3>
                  <p className="text-sm text-foreground/70">Powered by advanced AI systems</p>
                </div>
                <div className="space-y-3">
                  {[
                    { id: "AI 1", cap: "Lead Enrichment", use: "Auto-enrich CRM", Icon: TbDatabaseImport, color: "from-blue-500/30 to-blue-600/20" },
                    { id: "AI 2", cap: "Chatbot", use: "Qualify + route", Icon: TbRobot, color: "from-purple-500/30 to-purple-600/20" },
                    { id: "AI 3", cap: "Creative Gen", use: "Ads & hooks", Icon: TbSparkles, color: "from-amber-500/30 to-amber-600/20" },
                  ].map((r) => (
                    <div
                      key={r.id}
                      className="group grid grid-cols-12 gap-4 items-center rounded-xl bg-surface border-2 border-border hover:border-accent/60 hover:bg-surface/90 p-4 transition-all duration-200 shadow-sm"
                    >
                      <div className="col-span-2 flex items-center justify-center">
                        <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${r.color} flex items-center justify-center border border-border/50 group-hover:scale-110 transition-transform shadow-sm`}>
                          <r.Icon className="h-5 w-5 text-accent" />
                        </div>
                      </div>
                      <div className="col-span-3">
                        <div className="text-sm font-bold text-foreground">{r.id}</div>
                      </div>
                      <div className="col-span-4">
                        <div className="text-sm font-medium text-foreground/90">{r.cap}</div>
                      </div>
                      <div className="col-span-3">
                        <div className="text-xs text-foreground/80 text-right">{r.use}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


