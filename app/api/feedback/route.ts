
import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { FeedbackSchema } from "@/lib/schemas";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        // Validate with Zod
        const result = FeedbackSchema.safeParse(body);
        if (!result.success) {
            return NextResponse.json({ error: result.error.flatten() }, { status: 400 });
        }

        const { message, sender_email } = result.data;
        const { sentiment, suggestion } = body; // These come from AI analysis, not user input directly validated, or validated loosely

        const { error } = await supabase.from("feedback").insert({
            message,
            sender_email: sender_email || null,
            sentiment,
            suggestion
        });

        if (error) {
            console.error("Supabase Insert Error:", error);
            return NextResponse.json({ error: "Failed to save feedback" }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("API Error:", err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
