
import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GOOGLE_API_KEY) {
    throw new Error("Missing Google API Key");
}

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
// Using latest gemini-pro model
export const model = genAI.getGenerativeModel({ model: "gemini-pro" });
