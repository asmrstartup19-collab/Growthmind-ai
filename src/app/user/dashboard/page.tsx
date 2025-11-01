"use client";

import { useSession } from "@/lib/auth-client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function UserDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth");
      return;
    }
    if (status === "authenticated" && session?.user.role === "ADMIN") {
      router.push("/admin/dashboard");
      return;
    }
  }, [session, status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-foreground/60">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome, {session?.user.name || session?.user.email}!</h1>
          <p className="text-foreground/60">Your personal dashboard</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href="/blogs"
            className="bg-surface border border-border rounded-lg p-6 hover:border-accent/50 transition-colors"
          >
            <h3 className="text-xl font-semibold mb-2">📚 Browse Blogs</h3>
            <p className="text-foreground/70">
              Explore our latest articles and insights
            </p>
          </Link>

          <Link
            href="/apps"
            className="bg-surface border border-border rounded-lg p-6 hover:border-accent/50 transition-colors"
          >
            <h3 className="text-xl font-semibold mb-2">🚀 Discover Apps</h3>
            <p className="text-foreground/70">
              Check out our collection of powerful apps
            </p>
          </Link>

          <Link
            href="/pricing"
            className="bg-surface border border-border rounded-lg p-6 hover:border-accent/50 transition-colors"
          >
            <h3 className="text-xl font-semibold mb-2">💰 View Pricing</h3>
            <p className="text-foreground/70">
              Find the perfect plan for your needs
            </p>
          </Link>
        </div>

        <div className="mt-12 bg-surface border border-border rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">Account Information</h2>
          <div className="space-y-2">
            <div>
              <span className="text-foreground/60">Email:</span>{" "}
              <span className="font-medium">{session?.user.email}</span>
            </div>
            <div>
              <span className="text-foreground/60">Name:</span>{" "}
              <span className="font-medium">
                {session?.user.name || "Not set"}
              </span>
            </div>
            <div>
              <span className="text-foreground/60">Role:</span>{" "}
              <span className="font-medium">{session?.user.role}</span>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

