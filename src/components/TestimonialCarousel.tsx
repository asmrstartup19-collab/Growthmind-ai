"use client";

import { useEffect, useRef, useState } from "react";

type Testimonial = {
  quote: string;
  author: string;
  role?: string;
};

const testimonials: Testimonial[] = [
  { quote: "Our CPA dropped 38% after the automation rollout.", author: "A. Patel", role: "Ecom Founder" },
  { quote: "They rebuilt our funnel; lead-to-call rose to 11.4%.", author: "J. Kim", role: "SaaS COO" },
  { quote: "YouTube ops let us publish 5x content with same team.", author: "M. Rivera", role: "Media Lead" },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    timerRef.current && window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 4500);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">What Clients Say</h2>
          <p className="mt-3 text-white/70">Direct feedback from founders and marketing leaders.</p>
        </div>
        <div className="mt-8 relative overflow-hidden rounded-2xl border border-white/10 bg-[color:var(--surface)]/60 p-8">
          <div className="min-h-28">
            {testimonials.map((t, i) => (
              <figure key={i} className={`transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0 absolute inset-0"}`}>
                <blockquote className="text-xl text-white/90">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-white/60">— {t.author}{t.role ? `, ${t.role}` : ""}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2.5 w-2.5 rounded-full ${i === index ? "bg-[color:var(--accent)]" : "bg-white/20"}`}
                onClick={() => setIndex(i)}
                suppressHydrationWarning
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


