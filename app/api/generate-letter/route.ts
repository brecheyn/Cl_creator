import { NextResponse } from "next/server";
import { buildCoverLetterPrompt } from "@/lib/ai/promptBuilder";
import { callLLM } from "@/lib/ai/llmClient";

export async function POST(req: Request) {
  try {
    const { cv, offerText } = await req.json();

    if (!cv || !offerText) {
      return NextResponse.json({ error: "CV et offre requis" }, { status: 400 });
    }

    const prompt = buildCoverLetterPrompt(cv, offerText);
    const letter = await callLLM(prompt);

    return NextResponse.json({ success: true, letter });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
