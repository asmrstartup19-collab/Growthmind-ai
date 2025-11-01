import { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

async function getBlog(slug: string) {
  try {
    const blog = await prisma.blog.findFirst({
      where: { 
        slug,
        published: true 
      },
      include: { author: true },
    });
    return blog;
  } catch (error) {
    console.error("Database error:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  try {
    const { slug } = await params;
    const blog = await getBlog(slug);
    if (!blog) {
      return { title: "Blog Not Found - GrowthMind AI" };
    }
    return {
      title: `${blog.title} - GrowthMind AI`,
      description: blog.excerpt || blog.content.substring(0, 160),
    };
  } catch (error) {
    return { title: "Blog - GrowthMind AI" };
  }
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    notFound();
  }

  // Increment views
  try {
    await prisma.blog.update({
      where: { id: blog.id },
      data: { views: { increment: 1 } },
    });
  } catch (error) {
    // Silently fail view increment if database is unavailable
    console.error("Failed to increment views:", error);
  }

  return (
    <div className="min-h-screen">
      <article className="max-w-4xl mx-auto px-6 py-20">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-accent hover:underline mb-8"
        >
          ← Back to Blogs
        </Link>

        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{blog.title}</h1>
          <div className="flex items-center gap-4 text-foreground/60">
            <span>{blog.author.name || "Admin"}</span>
            <span>•</span>
            <time dateTime={blog.createdAt.toISOString()}>
              {new Date(blog.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span>•</span>
            <span>{blog.views} views</span>
          </div>
        </header>

        {blog.image && (
          <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-8">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div
          className="prose prose-invert max-w-none text-foreground/90"
          dangerouslySetInnerHTML={{ __html: blog.content.replace(/\n/g, "<br />") }}
        />

        {blog.excerpt && (
          <div className="mt-8 p-4 bg-surface border border-border rounded-lg">
            <p className="text-foreground/80 italic">{blog.excerpt}</p>
          </div>
        )}
      </article>
      <Footer />
    </div>
  );
}

