import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") || "";

  if (query.length < 2) {
    return NextResponse.json([]);
  }

  try {
    const results = await prisma.searchIndex.findMany({
      where: {
        published: true,
        OR: [
          { title: { contains: query } },
          { summary: { contains: query } },
        ],
      },
      take: 20,
      orderBy: { title: "asc" },
    });

    return NextResponse.json(results);
  } catch {
    return NextResponse.json([]);
  }
}
