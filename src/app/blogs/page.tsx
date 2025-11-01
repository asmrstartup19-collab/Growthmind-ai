import { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Blogs - GrowthMind AI",
  description: "Read our latest articles on AI marketing, automation, and growth strategies",
};

export const dynamic = "force-dynamic";

async function getBlogs() {
  try {
    const blogs = await prisma.blog.findMany({
      where: { published: true },
      include: { author: true },
      orderBy: { createdAt: "desc" },
    });
    return blogs;
  } catch (error) {
    console.error("Database error:", error);
    // Return empty array if database is not available
    return [];
  }
}

export default async function BlogsPage() {
  let blogs;
  let dbError = false;
  
  try {
    blogs = await getBlogs();
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
    blogs = [];
    dbError = true;
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">
            Our Blog
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Insights, tips, and strategies to help you grow your business
          </p>
        </div>

        {dbError ? (
          <div className="text-center py-20">
            <div className="bg-surface border border-border rounded-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold mb-4 text-red-400">Database Connection Error</h3>
              <p className="text-foreground/70 mb-4">
                Unable to connect to the database. Please ensure:
              </p>
              <ul className="text-left text-foreground/60 space-y-2 mb-6">
                <li>• PostgreSQL is running on localhost:5432</li>
                <li>• DATABASE_URL in .env file is correct</li>
                <li>• Database has been created and migrations have been run</li>
              </ul>
              <p className="text-sm text-foreground/50">
                Run: <code className="bg-muted px-2 py-1 rounded">npm run prisma:migrate</code>
              </p>
            </div>
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-foreground/60 text-lg">No blogs published yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/blogs/${blog.slug}`}
                className="bg-surface border border-border rounded-lg overflow-hidden hover:border-accent/50 transition-colors group"
              >
                {blog.image && (
                  <div className="aspect-video bg-muted overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-foreground/70 mb-4 line-clamp-2">
                    {blog.excerpt || blog.content.substring(0, 150) + "..."}
                  </p>
                  <div className="flex items-center justify-between text-sm text-foreground/60">
                    <span>{blog.author.name || "Admin"}</span>
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

