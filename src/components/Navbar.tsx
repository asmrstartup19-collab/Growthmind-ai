"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSession, signOut } from "@/lib/auth-client";
import ThemeToggle from "./ThemeToggle";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { data: session } = useSession();
  const pathname = usePathname();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path: string) => pathname === path;

  return (
    <header className={`sticky top-0 z-50 backdrop-blur border-b transition ${
      elevated 
        ? "bg-surface/80 border-border shadow-lg" 
        : "bg-surface/50 border-transparent"
    }`}>
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-wide text-xl text-accent">
          GrowthMind AI
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link 
            className={`transition-colors hover:text-accent ${isActive("/") ? "text-accent" : "text-foreground/80"}`}
            href="/"
          >
            Home
          </Link>
          <Link 
            className={`transition-colors hover:text-accent ${isActive("/features") ? "text-accent" : "text-foreground/80"}`}
            href="/features"
          >
            Features
          </Link>
          <Link 
            className={`transition-colors hover:text-accent ${isActive("/blogs") ? "text-accent" : "text-foreground/80"}`}
            href="/blogs"
          >
            Blogs
          </Link>
          <Link 
            className={`transition-colors hover:text-accent ${isActive("/pricing") ? "text-accent" : "text-foreground/80"}`}
            href="/pricing"
          >
            Pricing
          </Link>
          <Link 
            className={`transition-colors hover:text-accent ${isActive("/ai-generator") ? "text-accent" : "text-foreground/80"}`}
            href="/ai-generator"
          >
            AI Generator
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          {session ? (
            <>
              <Link
                href={session.user.role === "ADMIN" ? "/admin/dashboard" : "/user/dashboard"}
                className="px-4 py-2 text-sm font-medium hover:text-accent transition-colors"
              >
                Dashboard
              </Link>
              <button
                onClick={() => signOut()}
                className="px-4 py-2 text-sm font-medium hover:text-accent transition-colors"
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link
              href="/auth"
              className="rounded-md bg-accent text-black px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile */}
        <div ref={containerRef} className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-border"
            suppressHydrationWarning
          >
            <span className="sr-only">Menu</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeWidth="2" strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16"/>
            </svg>
          </button>
          {open && (
            <div className="absolute right-4 top-full mt-2 w-56 rounded-lg border border-border bg-surface p-2 shadow-xl">
              <Link
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
                href="/"
              >
                Home
              </Link>
              <Link
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
                href="/features"
              >
                Features
              </Link>
              <Link
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
                href="/blogs"
              >
                Blogs
              </Link>
              <Link
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
                href="/pricing"
              >
                Pricing
              </Link>
              <Link
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
                href="/ai-generator"
              >
                AI Generator
              </Link>
              {session ? (
                <>
                  <div className="border-t border-border my-2"></div>
                  <Link
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
                    href={session.user.role === "ADMIN" ? "/admin/dashboard" : "/user/dashboard"}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      setOpen(false);
                    }}
                    className="w-full text-left rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <div className="border-t border-border my-2"></div>
                  <Link
                    onClick={() => setOpen(false)}
                    className="block rounded-md bg-accent text-black px-3 py-2 text-sm text-center font-medium hover:opacity-90"
                    href="/auth"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}


