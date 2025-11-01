import { NextResponse } from "next/server";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const apps = await prisma.app.findMany({
      include: { author: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(apps);
  } catch (error) {
    console.error("Error fetching apps:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, slug, description, image, link, category, published } =
      await request.json();

    if (!name || !slug || !description) {
      return NextResponse.json(
        { error: "Name, slug, and description are required" },
        { status: 400 }
      );
    }

    const existingApp = await prisma.app.findUnique({
      where: { slug },
    });

    if (existingApp) {
      return NextResponse.json(
        { error: "App with this slug already exists" },
        { status: 400 }
      );
    }

    const app = await prisma.app.create({
      data: {
        name,
        slug,
        description,
        image: image || null,
        link: link || null,
        category: category || null,
        published: published || false,
        authorId: session.user.id,
      },
      include: { author: true },
    });

    return NextResponse.json(app, { status: 201 });
  } catch (error) {
    console.error("Error creating app:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

