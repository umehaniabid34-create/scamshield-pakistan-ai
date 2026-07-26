import { SYSTEM_PROMPT, SCAM_CATEGORY_IDS } from "../../../lib/prompts";

export const runtime = "nodejs";

const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5";
const MAX_TEXT_LEN = 4000;

function extractJson(raw) {
  // The model is instructed to return raw JSON, but we defensively strip
  // markdown fences or stray text just in case, so the UI never crashes
  // on a slightly-off response.
  const cleaned = raw.replace(/```json/gi, "").replace(/```/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("No JSON object found in AI response");
  return JSON.parse(cleaned.slice(start, end + 1));
}

function clampScore(n) {
  const num = Number.isFinite(n) ? n : 0;
  return Math.max(0, Math.min(100, Math.round(num)));
}

function sanitizeResult(parsed) {
  const allowedVerdicts = ["scam", "likely_scam", "uncertain", "likely_genuine", "genuine"];
  const verdict = allowedVerdicts.includes(parsed.verdict) ? parsed.verdict : "uncertain";
  const scam_type = SCAM_CATEGORY_IDS.includes(parsed.scam_type) ? parsed.scam_type : "other";
  const flagged_phrases = Array.isArray(parsed.flagged_phrases)
    ? parsed.flagged_phrases.filter((p) => typeof p === "string").slice(0, 5)
    : [];

  return {
    verdict,
    scam_score: clampScore(parsed.scam_score),
    scam_type,
    flagged_phrases,
    reasoning: typeof parsed.reasoning === "string" ? parsed.reasoning.slice(0, 700) : "",
    recommended_action: typeof parsed.recommended_action === "string" ? parsed.recommended_action.slice(0, 700) : "",
  };
}

export async function POST(req) {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return Response.json({ error: "missing_api_key" }, { status: 500 });
    }

    const body = await req.json();
    const { mode, text, imageBase64, mediaType } = body || {};

    let userContent;
    if (mode === "image") {
      if (!imageBase64 || !mediaType) {
        return Response.json({ error: "missing_image" }, { status: 400 });
      }
      userContent = [
        {
          type: "image",
          source: { type: "base64", media_type: mediaType, data: imageBase64 },
        },
        {
          type: "text",
          text: "This is a screenshot of a message/call sent to a user in Pakistan. Analyze it per your instructions and return only the JSON object.",
        },
      ];
    } else {
      const trimmed = (text || "").trim().slice(0, MAX_TEXT_LEN);
      if (!trimmed) {
        return Response.json({ error: "missing_text" }, { status: 400 });
      }
      userContent = [
        {
          type: "text",
          text: `Analyze this message received by a user in Pakistan. Return only the JSON object.\n\n---\n${trimmed}\n---`,
        },
      ];
    }

    const apiRes = await fetch(ANTHROPIC_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 700,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: userContent }],
      }),
    });

    if (!apiRes.ok) {
      const errText = await apiRes.text();
      console.error("Anthropic API error:", apiRes.status, errText);
      return Response.json({ error: "ai_provider_error", status: apiRes.status }, { status: 502 });
    }

    const data = await apiRes.json();
    const textBlock = (data.content || []).find((b) => b.type === "text");
    if (!textBlock) {
      return Response.json({ error: "empty_ai_response" }, { status: 502 });
    }

    const parsed = extractJson(textBlock.text);
    const result = sanitizeResult(parsed);

    return Response.json({ result });
  } catch (err) {
    console.error("Analyze route failed:", err);
    return Response.json({ error: "server_error" }, { status: 500 });
  }
}
