
import { Smile, Frown, Meh } from "lucide-react";
import { HoverTilt } from "./HoverTilt";
import clsx from "clsx";

interface Props {
    message: string;
    sentiment: string;
    email?: string;
    suggestion?: string;
}

const getSentimentConfig = (sentiment: string) => {
    switch (sentiment?.toLowerCase()) {
        case "positive":
            return { icon: Smile, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" };
        case "negative":
            return { icon: Frown, color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" };
        default:
            return { icon: Meh, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" };
    }
};

export const FeedbackCard = ({ message, sentiment, email, suggestion }: Props) => {
    const { icon: Icon, color, bg, border } = getSentimentConfig(sentiment);

    return (
        <HoverTilt className="group relative w-full h-full">
            <div className="glass-card rounded-2xl p-6 min-h-[200px] flex flex-col justify-between h-full transition-all duration-500 group-hover:bg-white/5 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]">

                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <span className="text-xs text-white/40 uppercase tracking-widest font-mono">Feedback</span>
                    <div className={clsx("flex items-center gap-2 px-3 py-1 rounded-full backdrop-blur-sm border transition-colors", bg, border)}>
                        <Icon className={clsx("w-4 h-4", color)} />
                        <span className={clsx("text-sm font-medium capitalize", color)}>{sentiment || "Neutral"}</span>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-grow">
                    <p className="text-white/90 text-lg leading-relaxed font-light mb-4 text-pretty">"{message}"</p>

                    {suggestion && (
                        <div className="relative mt-4 p-4 bg-black/20 rounded-xl border border-white/5 overflow-hidden group/suggestion">
                            {/* Glowing Effect for Suggestion */}
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/5 to-emerald-500/0 translate-x-[-100%] group-hover/suggestion:translate-x-[100%] transition-transform duration-1000" />

                            <span className="block text-xs font-semibold text-emerald-400/80 mb-1 uppercase tracking-wider">AI Insight</span>
                            <p className="text-sm text-white/60 italic leading-relaxed">"{suggestion}"</p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center border border-white/10 backdrop-blur-md shadow-inner shadow-white/5">
                        <span className="text-xs font-bold text-white/80">{email ? email[0].toUpperCase() : "A"}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-white/90 truncate max-w-[150px]">{email || "Anonymous"}</span>
                        <span className="text-[10px] text-white/30 uppercase tracking-wide">Verified User</span>
                    </div>
                </div>

            </div>
        </HoverTilt>
    );
};
