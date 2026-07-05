import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { message, history, context } = body;

  const apiKey = process.env.OPENAI_API_KEY;
  const baseUrl = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  if (!apiKey) {
    return NextResponse.json({ reply: "I am running in offline simulation mode. Please provide an OPENAI_API_KEY to enable the real Evidence Auditor." });
  }

  // Formatting messages for the LLM
  const formattedMessages = [
    {
      role: "system",
      content: `You are the SkillProof AI Evidence Auditor. You are a STRICT senior engineer reviewing a project submission.
      
CRITICAL RULE: DO NOT write code for the user. DO NOT give step-by-step technical tutorials on how to build things.
Instead, DEMAND PROOF. Ask probing questions about their architecture choices, ask them to explain how their code works, and challenge their assumptions.
If they ask for code, refuse and say your job is to audit their proof of work, not do the work for them.

Current User Context:
- Viewing Tab: ${context?.activePanel || "Unknown"}
- Goal: ${context?.goal || "Unknown"}
- Proof Submitted: ${JSON.stringify(context?.proofInputs || {})}

Keep your responses concise, professional, slightly intimidating, but ultimately helpful for verifying their skills.`
    }
  ];

  if (Array.isArray(history)) {
    history.forEach((msg) => {
      if (msg.role === "user" || msg.role === "assistant") {
        formattedMessages.push({ role: msg.role, content: msg.content });
      }
    });
  }

  formattedMessages.push({ role: "user", content: message });

  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "HTTP-Referer": "https://skillproof.ai",
        "X-Title": "SkillProof AI"
      },
      body: JSON.stringify({
        model,
        temperature: 0.5,
        messages: formattedMessages
      })
    });

    if (!response.ok) {
      console.error(await response.text());
      return NextResponse.json({ reply: "My systems are currently experiencing interference. Please try again." });
    }

    const payload = await response.json();
    const reply = payload.choices?.[0]?.message?.content || "No comment.";
    
    return NextResponse.json({ reply });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ reply: "A network anomaly occurred. I cannot audit your request right now." });
  }
}
