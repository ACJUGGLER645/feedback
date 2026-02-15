
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { supabase } from "@/lib/supabase";
import { FeedbackCard } from "@/components/FeedbackCard";
import { redirect } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";

// Dynamically import DashboardScene (Client Component with R3F which needs window)
const DashboardScene = dynamic(() => import("@/components/DashboardScene").then(mod => mod.DashboardScene), { ssr: false });

export const revalidate = 0; // Disable caching to see new feedback

export default async function Dashboard() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/api/auth/signin");
    }

    const { data: feedbackEntries, error } = await supabase
        .from("feedback")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Supabase fetch error:", error);
    }

    return (
        <div className="relative min-h-screen p-6 md:p-12 overflow-hidden">
            {/* Background 3D Scene */}
            <DashboardScene />

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Header */}
                <header className="mb-16 flex flex-col md:flex-row items-center justify-between gap-6 glass p-8 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl">
                    <div>
                        <h1 className="text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 drop-shadow-sm">
                            Liquid Feedback
                        </h1>
                        <p className="text-emerald-100/60 mt-2 font-light text-lg tracking-wide">
                            Analyzing sentiments for <span className="font-semibold text-white">{session?.user?.email}</span>
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link
                            href="/api/auth/signout"
                            className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-medium text-white/80 hover:text-white backdrop-blur-md"
                        >
                            Sign Out
                        </Link>
                    </div>
                </header>

                {/* Feedback Grid */}
                {feedbackEntries && feedbackEntries.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 perspective-[2000px]">
                        {feedbackEntries.map((feedback) => (
                            <div key={feedback.id} className="h-full">
                                <FeedbackCard
                                    message={feedback.message}
                                    sentiment={feedback.sentiment}
                                    email={feedback.sender_email}
                                    suggestion={feedback.suggestion}
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center p-20 glass rounded-3xl border border-white/5 text-center">
                        <p className="text-2xl text-white/40 font-light">No feedback received yet.</p>
                        <p className="text-emerald-400/60 mt-2 text-sm">Be the first to share your thoughts!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
