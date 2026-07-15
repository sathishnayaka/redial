import type { CampaignSettings, ScoreResult } from "@/lib/scoring";

interface SubmitPayload {
  settings: CampaignSettings;
  result: ScoreResult;
}

export async function POST(request: Request) {
  const payload = (await request.json()) as SubmitPayload;

  console.log("[submit] campaign received:", JSON.stringify(payload, null, 2));

  return Response.json({
    ok: true,
    message: "Campaign submitted",
    receivedAt: new Date().toISOString(),
    ...payload,
  });
}
