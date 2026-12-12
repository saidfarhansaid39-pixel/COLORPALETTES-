import { NextResponse } from "next/server";
import { callHelloFunction } from "@/lib/neon-functions";

export async function GET() {
  try {
    const text = await callHelloFunction();
    return NextResponse.json({ ok: true, service: "neon-functions", text });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        service: "neon-functions",
        error: error instanceof Error ? error.message : "Function call failed",
      },
      { status: 502 },
    );
  }
}
