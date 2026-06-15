import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const concepts = await prisma.concept.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    });
    return NextResponse.json(concepts);
  } catch {
    return NextResponse.json({ error: "Failed to fetch concepts" }, { status: 500 });
  }
}
