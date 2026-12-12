import { NextResponse } from "next/server";
import { z } from "zod";
import { suggestPaletteName } from "@/lib/ai-gateway";
import { getSession } from "@/lib/session";

const inputSchema = z.object({
  colors: z
    .array(z.string().regex(/^#?[0-9a-fA-F]{6}$/))
    .min(1)
    .max(12),
});

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = inputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Send colors: an array of 1-12 hex values." },
      { status: 400 },
    );
  }

  const colors = parsed.data.colors.map((color) =>
    color.startsWith("#") ? color.toUpperCase() : `#${color.toUpperCase()}`,
  );

  try {
    const name = await suggestPaletteName(colors);
    return NextResponse.json({ ok: true, service: "neon-ai-gateway", name, colors });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        service: "neon-ai-gateway",
        error: error instanceof Error ? error.message : "Completion failed",
        hint:
          "The AI Gateway needs prepaid credits before any model is enabled: https://console.neon.tech/app/org-lucky-surf-98218773/billing",
      },
      { status: 503 },
    );
  }
}
