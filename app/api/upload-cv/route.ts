import { NextResponse } from "next/server";
import { parsePdfCv } from "@/lib/cv-parser/pdfParser";
import { normalizeCv } from "@/lib/cv-parser/normalizeCv";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("cv") as File;
    const textInput = formData.get("cvText") as string;

    if (textInput && textInput.trim()) {
      const cvJson = normalizeCv(textInput);
      return NextResponse.json({ success: true, cv: cvJson });
    }

    if (file) {
      if (!file.type.includes("pdf")) {
        return NextResponse.json({ error: "PDF requis" }, { status: 400 });
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      const rawText = await parsePdfCv(buffer);
      const cvJson = normalizeCv(rawText);
      return NextResponse.json({ success: true, cv: cvJson });
    }

    return NextResponse.json({ error: "CV requis" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
