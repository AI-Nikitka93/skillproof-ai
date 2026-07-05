import { NextRequest, NextResponse } from "next/server";
import { buildMissionPack, defaultGoal } from "@/lib/strategy";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as { goal?: string };
  const goal = body.goal || defaultGoal;

  const apiKey = process.env.OPENAI_API_KEY;
  const baseUrl = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
  const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

  if (!apiKey) {
    return NextResponse.json(buildMissionPack(goal));
  }

  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        temperature: 0.35,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "Return strict JSON for a SkillProof AI mission. Keep the same schema keys as the provided baseline. Do not invent customer traction or verified facts."
          },
          {
            role: "user",
            content: JSON.stringify(buildMissionPack(goal))
          }
        ]
      })
    });

    if (!response.ok) {
      return NextResponse.json(buildMissionPack(goal));
    }

    const payload = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = payload.choices?.[0]?.message?.content;
    if (!content) {
      return NextResponse.json(buildMissionPack(goal));
    }

    const modelPack = JSON.parse(content);
    return NextResponse.json({ ...modelPack, generatedBy: "model" });
  } catch {
    return NextResponse.json(buildMissionPack(goal));
  }
}

