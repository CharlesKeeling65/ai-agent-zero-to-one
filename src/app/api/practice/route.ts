import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const practices = await prisma.practice.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    });
    return NextResponse.json(practices);
  } catch {
    return NextResponse.json({ error: "Failed to fetch practices" }, { status: 500 });
  }
}
