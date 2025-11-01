import { services } from "@/data/services";
import { HiOutlineCpuChip } from "react-icons/hi2";
import { FiBarChart2 } from "react-icons/fi";
import { FaYoutube } from "react-icons/fa6";
import { LuLink2 } from "react-icons/lu";
import { LuBrain } from "react-icons/lu";

export default function Services() {
  return (
    <section id="services" className="py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Services</h2>
          <p className="mt-3 text-white/70 max-w-2xl mx-auto">High-leverage systems combining AI, media, and performance marketing to scale profitably.</p>
        </div>

        <div className="mt-6 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {services.map((s) => (
            <div key={s.title} className="group revealed relative overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent)] p-5 transition hover:border-white/20 hover:shadow-[0_12px_40px_rgba(0,0,0,.35)] hover:-translate-y-0.5">
              <div className="absolute -top-12 -right-12 h-24 w-24 rounded-full blur-2xl opacity-20" style={{ background: "radial-gradient(closest-side, #ffd300, transparent)" }} />
              <span className="absolute right-4 top-4 inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--accent)] opacity-70 group-hover:opacity-100" />
              <div className="flex items-center gap-3">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 text-base" aria-hidden>
                  {s.icon === "robot" && <HiOutlineCpuChip className="h-5 w-5" />}
                  {s.icon === "chart" && <FiBarChart2 className="h-5 w-5" />}
                  {s.icon === "youtube" && <FaYoutube className="h-5 w-5" />}
                  {s.icon === "link" && <LuLink2 className="h-5 w-5" />}
                  {s.icon === "brain" && <LuBrain className="h-5 w-5" />}
                </div>
                <h3 className="text-base font-medium">{s.title}</h3>
              </div>
              <p className="mt-2 text-sm text-white/75">{s.description}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-white/80">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 text-sm text-[color:var(--accent)]">Learn more →</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


