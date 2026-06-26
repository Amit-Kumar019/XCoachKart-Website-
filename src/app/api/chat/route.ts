import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

// Helper function to escape special regex characters
function escapeRegExp(str: string) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = body.message;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { success: false, error: "Message field is required." },
        { status: 400 }
      );
    }

    const filePath = path.join(process.cwd(), "knowledge_base.json");
    const fileContents = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(fileContents);

    const fallbackAnswer =
      data.system_instructions?.fallback_lead_capture ||
      "Main is baare me abhi nahi bta paunga. Please apna Name aur Phone Number share karein taaki hum aapse connect kar sakein.";

    // Merge FAQs from different sections into a search index
    const faqData: Array<{ keywords: string[]; question: string; answer: string }> = [
      ...(data.client_flows?.faqs || []),
      ...(data.trainer_flows?.faqs || []),
      ...(data.general_faqs || []),
    ];

    const queryNormalized = message.toLowerCase().trim();

    let bestMatch = null;
    let maxMatchCount = 0;

    for (const faq of faqData) {
      let matchCount = 0;
      for (const keyword of faq.keywords) {
        const keywordLower = keyword.toLowerCase();
        
        if (keywordLower.length <= 3) {
          const regex = new RegExp(`\\b${escapeRegExp(keywordLower)}\\b`, "i");
          if (regex.test(queryNormalized)) {
            matchCount++;
          }
        } else {
          if (queryNormalized.includes(keywordLower)) {
            matchCount++;
          }
        }
      }

      if (matchCount > maxMatchCount) {
        maxMatchCount = matchCount;
        bestMatch = faq;
      }
    }

    if (bestMatch && maxMatchCount > 0) {
      return NextResponse.json({
        success: true,
        answer: bestMatch.answer,
      });
    }

    // Return the strict fallback answer
    return NextResponse.json({
      success: false,
      fallback: true,
      answer: fallbackAnswer
    });

  } catch (error: any) {
    console.error("Chat API Route Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
