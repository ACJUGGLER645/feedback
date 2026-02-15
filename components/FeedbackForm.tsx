
"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Loader2, Sparkles, Send, User } from "lucide-react";
import clsx from "clsx";

export const FeedbackForm = () => {
    const { data: session } = useSession();
    const [message, setMessage] = useState("");
    const [suggestion, setSuggestion] = useState("");
    const [sentiment, setSentiment] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const analyzeFeedback = async () => {
        if (!message || message.length < 10) {
            setError("Please enter at least 10 characters to analyze.");
            return;
        }
        setError("");
        setIsLoading(true);
        setSuggestion("");
        setSentiment("");

        try {
            const res = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message }),
            });
            const data = await res.json();

            if (data.error) throw new Error(data.error);

            setSentiment(data.sentiment);
            setSuggestion(data.suggestion);
        } catch (err: any) {
            setError(err.message || "Failed to analyze feedback");
        } finally {
            setIsLoading(false);
        }
    };

    const submitFeedback = async (useSuggestion = false) => {
        const finalMessage = useSuggestion && suggestion ? suggestion : message;
        if (!finalMessage) return;

        setIsSubmitting(true);
        setError("");

        try {
            const res = await fetch("/api/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: finalMessage,
                    sender_email: session?.user?.email || "",
                    sentiment,
                    suggestion: useSuggestion ? message : suggestion, // Store alternatively if needed
                }),
            });

            const data = await res.json();
            if (!res.ok) {
                if (data.error && typeof data.error !== 'string') {
                    // Zod error flattened
                    setError("Validation failed: " + JSON.stringify(data.error));
                } else {
                    throw new Error(data.error || "Submission failed");
                }
                return;
            }

            setSuccess(true);
            setMessage("");
            setSuggestion("");
            setSentiment("");
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (success) {
        return (
            <div className="glass p-8 rounded-2xl text-center animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
                    <Sparkles className="text-emerald-400 w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                <p className="text-emerald-100/60 mb-6">Your feedback has been received and analyzed.</p>
                <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-sm font-medium"
                >
                    Send Another
                </button>
            </div>
        )
    }

    return (
        <div className="glass p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden max-w-2xl mx-auto w-full">
            {/* Glow effects */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            <div className="mb-8">
                <label className="block text-sm font-medium text-emerald-400 mb-2 uppercase tracking-wider">Your Message</label>
                <div className="relative group">
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all resize-none min-h-[150px] leading-relaxed"
                        placeholder="Share your thoughts..."
                        disabled={isLoading || isSubmitting}
                    />
                    <div className="absolute bottom-4 right-4 text-xs text-white/20 pointer-events-none">
                        {message.length} chars
                    </div>
                </div>
                {error && <p className="text-rose-400 text-sm mt-2 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-500" />{error}</p>}
            </div>

            <div className="flex flex-wrap gap-4 items-center justify-between">
                <div className="flex items-center gap-3">
                    {session?.user ? (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
                            <User className="w-3 h-3 text-emerald-400" />
                            <span className="text-xs text-white/50">{session.user.email}</span>
                        </div>
                    ) : (
                        <span className="text-xs text-white/30 italic">Posting anonymously</span>
                    )}
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={analyzeFeedback}
                        disabled={!message || isLoading || isSubmitting}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 hover:from-indigo-500/30 hover:to-purple-500/30 border border-indigo-500/30 transition-all text-indigo-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                        {isLoading ? <Loader2 className="animate-spin w-4 h-4" /> : <Sparkles className="w-4 h-4 group-hover:scale-110 transition-transform" />}
                        AI Polish
                    </button>

                    <button
                        onClick={() => submitFeedback(false)}
                        disabled={!message || isLoading || isSubmitting}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20 transition-all text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
                    >
                        {isSubmitting ? <Loader2 className="animate-spin w-4 h-4" /> : <Send className="w-4 h-4" />}
                        Send
                    </button>
                </div>
            </div>

            {/* AI Analysis Result */}
            {(suggestion || sentiment) && (
                <div className="mt-8 pt-8 border-t border-white/10 animate-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">AI Analysis</span>
                        {sentiment && (
                            <span className={clsx("text-xs px-2 py-1 rounded border capitalize",
                                sentiment === 'Positive' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                                    sentiment === 'Negative' ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' :
                                        'bg-amber-500/10 border-amber-500/20 text-amber-400'
                            )}>
                                {sentiment} Sentiment
                            </span>
                        )}
                    </div>

                    {suggestion && (
                        <div className="relative group/suggestion cursor-pointer" onClick={() => submitFeedback(true)}>
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent opacity-0 group-hover/suggestion:opacity-100 transition-opacity rounded-xl" />
                            <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-emerald-500/30 transition-colors">
                                <p className="text-emerald-100/80 italic text-sm leading-relaxed">"{suggestion}"</p>
                                <div className="mt-3 flex items-center gap-2 text-emerald-400 text-xs font-medium opacity-0 group-hover/suggestion:opacity-100 transition-opacity transform translate-y-1 group-hover/suggestion:translate-y-0">
                                    <Send className="w-3 h-3" />
                                    Click to send this version instead
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
