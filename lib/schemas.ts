
import { z } from "zod";

export const FeedbackSchema = z.object({
    message: z.string().min(10, "Message must be at least 10 characters").max(1000, "Message too long"),
    sender_email: z.string().email("Invalid email").optional().or(z.literal("")),
});

export type FeedbackInput = z.infer<typeof FeedbackSchema>;
