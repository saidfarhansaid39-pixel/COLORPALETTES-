import { NextResponse } from "next/server";
import { listGatewayModels } from "@/lib/ai-gateway";

export async function GET() {
  try {
    const models = await listGatewayModels();
    return NextResponse.json({
      ok: true,
      service: "neon-ai-gateway",
      total: models.length,
      enabled: models.filter((model) => model.enabled).length,
      models: models.slice(0, 20).map((model) => ({
        id: model.id,
        name: model.name,
        ownedBy: model.owned_by,
        enabled: model.enabled,
        unavailableReason: model.unavailable_reason,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        service: "neon-ai-gateway",
        error: error instanceof Error ? error.message : "Model list failed",
      },
      { status: 502 },
    );
  }
}
