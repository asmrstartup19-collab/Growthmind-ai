export default function Success() {
  const items = [
    { label: "Projects Delivered", value: "120+" },
    { label: "Industries Served", value: "10+" },
    { label: "Avg. Timeline", value: "4–8 weeks" },
    { label: "Satisfaction", value: "98%" },
  ];

  return (
    <section id="success" className="py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Client Success</h2>
          <p className="mt-2 text-white/70">We partner to ship, measure, and iterate until goals are met.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((m) => (
            <div key={m.label} className="reveal rounded-2xl border border-white/10 bg-[color:var(--surface)]/60 p-5 text-center">
              <div className="text-3xl font-semibold text-[color:var(--accent)]">{m.value}</div>
              <div className="mt-2 text-sm text-white/70">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


