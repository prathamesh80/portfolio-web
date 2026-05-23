import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: NextRequest) {
  try {
    const { message, context } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { reply: "AI service is not configured yet. Please contact Prathamesh directly at prathamesh8086@gmail.com" },
        { status: 200 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `${context}

User question: ${message}

Please answer in a friendly, concise, and professional manner. Keep responses under 150 words unless the question requires more detail. Use emojis sparingly to keep it engaging.`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    return NextResponse.json({ reply: text });
  } catch (error: unknown) {
    console.error("Gemini API error:", error);
    return NextResponse.json(
      {
        reply: "I'm having trouble connecting right now. Please try again or reach out to Prathamesh directly at prathamesh8086@gmail.com 📧",
      },
      { status: 200 }
    );
  }
}
