"use client";

import { useSession } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Footer from "@/components/Footer";

interface Blog {
  id: string;
  title: string;
  slug: string;
  published: boolean;
  views: number;
  createdAt: string;
}

interface App {
  id: string;
  name: string;
  slug: string;
  published: boolean;
  createdAt: string;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [apps, setApps] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"blogs" | "apps">("blogs");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth");
      return;
    }
    if (status === "authenticated" && session?.user.role !== "ADMIN") {
      router.push("/user/dashboard");
      return;
    }
    if (status === "authenticated") {
      fetchData();
    }
  }, [session, status, router]);

  const fetchData = async () => {
    try {
      const [blogsRes, appsRes] = await Promise.all([
        fetch("/api/admin/blogs"),
        fetch("/api/admin/apps"),
      ]);
      const blogsData = await blogsRes.json();
      const appsData = await appsRes.json();
      setBlogs(blogsData);
      setApps(appsData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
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
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-foreground/60">Manage your content and apps</p>
        </div>

        <div className="flex gap-4 mb-8 border-b border-border">
          <button
            onClick={() => setActiveTab("blogs")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "blogs"
                ? "border-b-2 border-accent text-accent"
                : "text-foreground/60 hover:text-foreground"
            }`}
          >
            Blogs ({blogs.length})
          </button>
          <button
            onClick={() => setActiveTab("apps")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "apps"
                ? "border-b-2 border-accent text-accent"
                : "text-foreground/60 hover:text-foreground"
            }`}
          >
            Apps ({apps.length})
          </button>
        </div>

        {activeTab === "blogs" ? (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Blogs</h2>
              <Link
                href="/admin/dashboard/blogs/new"
                className="bg-accent text-black px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                + New Blog
              </Link>
            </div>

            <div className="space-y-4">
              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-surface border border-border rounded-lg p-4 flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-semibold">{blog.title}</h3>
                    <p className="text-sm text-foreground/60">
                      {blog.published ? "Published" : "Draft"} • {blog.views} views •{" "}
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/dashboard/blogs/${blog.id}/edit`}
                      className="px-3 py-1 bg-surface border border-border rounded hover:bg-muted transition-colors"
                    >
                      Edit
                    </Link>
                    <Link
                      href={`/blogs/${blog.slug}`}
                      className="px-3 py-1 bg-surface border border-border rounded hover:bg-muted transition-colors"
                      target="_blank"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))}
              {blogs.length === 0 && (
                <div className="text-center py-12 text-foreground/60">
                  No blogs yet. Create your first blog!
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Apps</h2>
              <Link
                href="/admin/dashboard/apps/new"
                className="bg-accent text-black px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                + New App
              </Link>
            </div>

            <div className="space-y-4">
              {apps.map((app) => (
                <div
                  key={app.id}
                  className="bg-surface border border-border rounded-lg p-4 flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-semibold">{app.name}</h3>
                    <p className="text-sm text-foreground/60">
                      {app.published ? "Published" : "Draft"} •{" "}
                      {new Date(app.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/dashboard/apps/${app.id}/edit`}
                      className="px-3 py-1 bg-surface border border-border rounded hover:bg-muted transition-colors"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              ))}
              {apps.length === 0 && (
                <div className="text-center py-12 text-foreground/60">
                  No apps yet. Create your first app!
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

