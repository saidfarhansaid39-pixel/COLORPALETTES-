import { NextResponse } from "next/server";
import { sealPaletteLikes } from "@/lib/realtime";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { id: idParam } = await params;
  const match = idParam.match(/^(\d+)/);
  if (!match) {
    return NextResponse.json({ error: "Invalid palette id" }, { status: 400 });
  }

  try {
    const sealed = await sealPaletteLikes(Number(match[1]));
    return NextResponse.json(sealed, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Could not seal live query",
      },
      { status: 502 },
    );
  }
}
