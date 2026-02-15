
import { FeedbackForm } from "@/components/FeedbackForm";
import Link from "next/link";
import { ArrowRight, LayoutDashboard } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden selection:bg-emerald-500/30">

      {/* Navbar/Header */}
      <nav className="absolute top-0 left-0 right-0 p-8 flex justify-between items-center z-50">
        <div className="text-white font-bold text-xl tracking-tighter flex items-center gap-2">
          <div className="w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]" />
          Antigravity
        </div>
        <Link href="/dashboard" className="px-5 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-medium backdrop-blur-md flex items-center gap-2">
          <LayoutDashboard className="w-4 h-4 text-emerald-400" />
          Dashboard Check
        </Link>
      </nav>

      {/* Hero Content */}
      <div className="z-10 text-center mb-16 max-w-4xl relative">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-emerald-500/20 blur-[100px] -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/20 mb-8 backdrop-blur-xl">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-emerald-300 text-xs font-medium tracking-wide uppercase">System Online</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white via-white/90 to-emerald-200/50 mb-8 tracking-tight leading-[0.9]">
          Liquid Feedback
        </h1>

        <p className="text-lg md:text-xl text-emerald-100/50 font-light leading-relaxed max-w-2xl mx-auto mb-10">
          A next-generation feedback system featuring <span className="text-emerald-400 font-normal">AI Sentiment Analysis</span> and real-time insights, wrapped in a pure glass interface.
        </p>
      </div>

      {/* Feedback Form Container */}
      <div className="relative z-10 w-full max-w-2xl perspective-[2000px] group">
        {/* Decorative Elements */}
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-[2rem] blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />

        <div className="transform transition-transform duration-500 hover:scale-[1.01]">
          <FeedbackForm />
        </div>
      </div>

      {/* Background Blobs */}
      <div className="fixed top-1/2 left-0 w-[800px] h-[800px] bg-emerald-900/10 rounded-full blur-[150px] -z-20 -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[150px] -z-20 translate-x-1/4 translate-y-1/4 pointer-events-none" />

    </main>
  );
}
