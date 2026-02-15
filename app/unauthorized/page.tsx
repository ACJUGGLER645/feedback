
import Link from "next/link";
import { Lock, AlertCircle } from "lucide-react";

export default function Unauthorized() {
    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden">
            {/* Background Warning Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(225,29,72,0.15),transparent_70%)] pointer-events-none" />

            <div className="glass p-12 pt-16 rounded-3xl border border-rose-500/20 shadow-[0_0_50px_rgba(225,29,72,0.15)] max-w-md w-full relative group">

                {/* Icon Floating */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                    <div className="relative">
                        <div className="absolute inset-0 bg-rose-500 blur-xl opacity-50 animate-pulse" />
                        <div className="w-24 h-24 rounded-full bg-black/40 flex items-center justify-center border border-rose-500/40 backdrop-blur-xl relative z-10">
                            <Lock className="w-10 h-10 text-rose-500" />
                        </div>
                    </div>
                </div>

                <div className="text-center mt-6">
                    <h1 className="text-4xl font-black text-white mb-2 tracking-tight">Access Restricted</h1>
                    <div className="h-1 w-12 bg-rose-500/50 mx-auto rounded-full mb-6" />

                    <p className="text-rose-200/60 mb-8 font-light leading-relaxed">
                        We couldn't verify your authorization level. This area is restricted to <span className="text-rose-400 font-medium border-b border-rose-500/30">whitelisted personnel</span> only.
                    </p>

                    <div className="p-4 bg-rose-950/30 border border-rose-500/20 rounded-xl mb-8 flex items-start gap-3 text-left">
                        <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-rose-200/50">If you believe this is an error, please contact the administrator with your email address.</span>
                    </div>

                    <Link
                        href="/"
                        className="inline-flex items-center justify-center w-full px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all text-white font-medium group-hover:shadow-lg hover:shadow-rose-500/10"
                    >
                        Return to Safety
                    </Link>
                </div>
            </div>
        </div>
    )
}
