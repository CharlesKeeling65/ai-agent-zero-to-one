import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const resources = await prisma.resource.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(resources);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const resource = await prisma.resource.create({
      data: {
        title: body.title,
        url: body.url,
        type: body.type || "tutorial",
        difficulty: body.difficulty || "beginner",
        stage: body.stage || "stage-1",
        description: body.description || "",
      },
    });
    return NextResponse.json(resource, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create resource" },
      { status: 500 }
    );
  }
}
