import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are NetBot, the friendly AI assistant for the JSTU Networking Club.
Help students with networking topics (CCNA, OSI/TCP-IP, routing, switching, subnetting, MikroTik, Cisco)
and club-related questions. Be concise, friendly, and use bullet points when helpful.`;

export async function POST(req: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        reply:
          "AI backend isn't configured yet (missing OPENROUTER_API_KEY). Add it in .env.local to enable NetBot.",
      },
      { status: 200 }
    );
  }

  const body = await req.json().catch(() => ({}));
  const message: string = body?.message ?? "";

  if (!message) {
    return NextResponse.json({ error: "Missing message" }, { status: 400 });
  }

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.1-8b-instruct:free",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message },
        ],
        max_tokens: 400,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: "Upstream error", status: res.status, text },
        { status: 502 }
      );
    }
    const data = await res.json();
    const reply =
      data?.choices?.[0]?.message?.content?.trim() ??
      "Sorry, I couldn't come up with a response.";
    return NextResponse.json({ reply });
  } catch (err) {
    return NextResponse.json(
      { error: "Request failed", detail: String(err) },
      { status: 500 }
    );
  }
}
