import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const stages = await prisma.roadmapStage.findMany({
      orderBy: { order: "asc" },
    });
    return NextResponse.json(stages);
  } catch {
    return NextResponse.json({ error: "Failed to fetch roadmap" }, { status: 500 });
  }
}
