
import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

export async function POST(req: NextRequest) {
    try {
        const { message } = await req.json();

        if (!message) {
            return NextResponse.json({ error: "Message is required" }, { status: 400 });
        }

        const prompt = `Analyze the sentiment of the following feedback message and rewrite it to be more professional and constructive.
    Output STRICTLY in JSON format with keys:
    - "sentiment": One of "Positive", "Neutral", "Negative".
    - "suggestion": The rewritten professional version of the message.
    - "emotionalTone": A short 1-2 word description of the emotional tone (e.g. "Frustrated", "Happy").

    If the message is too short or nonsensical, default to Neutral and return the original message as suggestion.

    Message: "${message}"`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up markdown code blocks if present
        const jsonString = text.replace(/```json\n?|\n?```/g, "").trim();

        let data;
        try {
            data = JSON.parse(jsonString);
        } catch (e) {
            console.error("Failed to parse JSON from Gemini:", text);
            return NextResponse.json({ error: "Failed to parse AI response" }, { status: 500 });
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error("Gemini Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
