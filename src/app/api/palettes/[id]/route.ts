import { NextRequest, NextResponse } from "next/server";
import { getPaletteById } from "@/lib/data";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: RouteContext) {
  const { id: idParam } = await params;
  const match = idParam.match(/^(\d+)/);
  if (!match) return NextResponse.json({ error: "Invalid palette id" }, { status: 400 });

  const palette = await getPaletteById(Number(match[1]));
  if (!palette) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json(palette);
}
