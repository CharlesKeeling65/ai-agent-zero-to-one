import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const tutorials = await prisma.tutorial.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(tutorials);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const tutorial = await prisma.tutorial.create({
      data: {
        title: body.title,
        slug: body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        content: body.content,
        excerpt: body.excerpt || "",
        stage: body.stage || "stage-1",
        difficulty: body.difficulty || "beginner",
      },
    });
    return NextResponse.json(tutorial, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create tutorial" },
      { status: 500 }
    );
  }
}
