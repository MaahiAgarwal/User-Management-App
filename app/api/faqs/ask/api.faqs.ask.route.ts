import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { getFaqAskApiUrl } from "@/lib/faqs";

function extractUpstreamAnswer(payload: unknown): string {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return "";
  }
  const record = payload as Record<string, unknown>;
  for (const field of ["answer", "response", "text", "data"]) {
    const value = record[field];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }
  return "";
}

async function askGoogle(question: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL?.trim() || "gemini-2.0-flash",
    contents: `Healthcare question: ${question}`,
    config: {
      systemInstruction:
        "You are a general healthcare FAQ assistant. Provide clear general information only, avoid diagnosing, and advise users to consult a healthcare professional for personal or urgent concerns.",
    },
  });

  const answer = response.text?.trim();
  if (!answer) {
    throw new Error("Gemini returned an empty answer.");
  }
  return answer;
}

async function askFaqBackend(question: string): Promise<string> {
  const url = getFaqAskApiUrl();
  let response: Response;

  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
      cache: "no-store",
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Unknown network error";
    throw new Error(`Unable to reach the FAQ service: ${detail}`);
  }

  if (!response.ok) {
    throw new Error(
      `FAQ service returned ${response.status} ${response.statusText || "error"}.`
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("FAQ service returned invalid JSON.");
  }

  const answer = extractUpstreamAnswer(payload);
  if (!answer) {
    throw new Error("FAQ service returned an empty answer.");
  }
  return answer;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { error: "Please provide a healthcare question." },
      { status: 400 }
    );
  }

  const questionValue = (body as Record<string, unknown>).question;
  if (typeof questionValue !== "string" || !questionValue.trim()) {
    return NextResponse.json(
      { error: "Please enter a healthcare question." },
      { status: 400 }
    );
  }

  const question = questionValue.trim();
  try {
    const answer = process.env.GEMINI_API_KEY?.trim()
      ? await askGoogle(question)
      : await askFaqBackend(question);

    return NextResponse.json({ answer }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "The answer service is temporarily unavailable.";
    return NextResponse.json(
      { error: `Unable to answer your question: ${message}` },
      { status: 502 }
    );
  }
}
