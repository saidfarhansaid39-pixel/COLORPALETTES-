import { NextRequest, NextResponse } from "next/server";
import { searchPalettes } from "@/lib/data";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  if (!q.trim()) return NextResponse.json({ palettes: [] });

  const palettes = await searchPalettes(q);
  return NextResponse.json({ query: q, palettes });
}
