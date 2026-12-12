import "server-only";
import OpenAI from "openai";

function getGatewayConfig() {
  const baseUrl = process.env.NEON_AI_GATEWAY_BASE_URL;
  const token = process.env.NEON_AI_GATEWAY_TOKEN;
  if (!baseUrl || !token) {
    throw new Error(
      "Neon AI Gateway is not configured: NEON_AI_GATEWAY_BASE_URL / NEON_AI_GATEWAY_TOKEN are missing.",
    );
  }
  return { baseUrl, token };
}

let client: OpenAI | undefined;

function getClient(): OpenAI {
  const { baseUrl, token } = getGatewayConfig();
  client ??= new OpenAI({
    apiKey: token,
    baseURL: `${baseUrl}/v1`,
  });
  return client;
}

export type GatewayModel = {
  id: string;
  name?: string;
  owned_by?: string;
  enabled?: boolean;
  unavailable_reason?: string;
};

/** List the live, branch-scoped model catalog (works even before credits are added). */
export async function listGatewayModels(): Promise<GatewayModel[]> {
  const { baseUrl, token } = getGatewayConfig();
  const response = await fetch(`${baseUrl}/v1/models`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`AI Gateway model list returned ${response.status}`);
  }
  const body = (await response.json()) as { data?: GatewayModel[] };
  return body.data ?? [];
}

/** Ask the gateway for a short, brandable palette name. */
export async function suggestPaletteName(colors: string[]): Promise<string> {
  const completion = await getClient().chat.completions.create({
    model: "gpt-5-mini",
    messages: [
      {
        role: "system",
        content:
          "You name color palettes. Reply with a short name only (2-5 words), title case, no quotes or punctuation at the end.",
      },
      {
        role: "user",
        content: `Name this palette from these hex colors: ${colors.join(", ")}`,
      },
    ],
    max_completion_tokens: 40,
  });

  const text = completion.choices[0]?.message?.content?.trim();
  if (!text) throw new Error("AI Gateway returned an empty completion.");
  return text;
}
