import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const frameworks = await prisma.framework.findMany({
      where: { published: true },
      orderBy: { name: "asc" },
    });
    return NextResponse.json(frameworks);
  } catch {
    return NextResponse.json({ error: "Failed to fetch frameworks" }, { status: 500 });
  }
}
