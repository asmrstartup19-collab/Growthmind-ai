import { caseStudies as cases } from "@/data/caseStudies";

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">
            Case Studies
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Selected projects and the systems behind the results. Real clients, real results.
          </p>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <article
              key={c.slug}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface hover:border-accent/50 transition-all duration-300"
            >
              {c.image && (
                <div className="aspect-video bg-muted overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-accent/20 text-accent rounded mb-2">
                      {c.industry}
                    </span>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                      {c.title}
                    </h3>
                  </div>
                  <span className="text-accent text-2xl font-bold whitespace-nowrap ml-4">
                    {c.metric}
                  </span>
                </div>
                <p className="text-foreground/80 mb-4 font-medium">{c.summary}</p>
                <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{c.description}</p>
                <ul className="space-y-2 text-sm text-foreground/80 mb-4">
                  {c.details.slice(0, 3).map((d, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                  {c.details.length > 3 && (
                    <li className="text-accent text-xs font-medium">
                      +{c.details.length - 3} more achievements
                    </li>
                  )}
                </ul>
                <div className="pt-4 border-t border-border">
                  <button className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1">
                    View Full Case Study
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


