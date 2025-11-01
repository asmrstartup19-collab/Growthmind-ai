"use client";
export default function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 bg-black/20 backdrop-blur">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 sm:grid-cols-3">
        <div>
          <div className="text-lg font-semibold">GrowthMind AI</div>
          <p className="mt-2 text-sm text-white/70">AI Marketing & Automation. Founded by Shlok Chauhan.</p>
          <p className="mt-3 text-xs text-white/50">Built with Next.js & Tailwind</p>
        </div>
        <nav>
          <div className="text-sm font-medium">Quick Links</div>
          <ul className="mt-2 text-sm space-y-2 text-white/80">
            <li><a className="hover:text-white" href="#services">Services</a></li>
            <li><a className="hover:text-white" href="#">Case Studies</a></li>
            <li><a className="hover:text-white" href="#contact">Contact</a></li>
          </ul>
        </nav>
        <div>
          <div className="text-sm font-medium">Newsletter</div>
          <form className="mt-3 flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              className="flex-1 rounded-md bg-[color:var(--surface)]/70 border border-white/10 px-3 py-2 text-sm placeholder:text-white/40 focus:outline-none focus:border-white/25" 
              placeholder="Your email"
              suppressHydrationWarning
            />
            <button 
              className="rounded-md px-4 py-2 text-sm bg-[color:var(--accent)] text-black hover:opacity-90"
              suppressHydrationWarning
            >
              Subscribe
            </button>
          </form>
          <div className="mt-3 flex gap-4 text-sm text-white/70">
            <a href="#">Twitter</a>
            <a href="#">LinkedIn</a>
            <a href="#">YouTube</a>
          </div>
        </div>
      </div>
      <div className="py-4 text-center text-xs text-white/50" suppressHydrationWarning>
        © {new Date().getFullYear()} GrowthMind AI. All rights reserved.
      </div>
    </footer>
  );
}


