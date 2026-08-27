import { Link } from "react-router-dom";
import { Sparkles, Code2, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200/80 bg-white/60 py-8 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/40">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Main credits banner */}
        <div className="flex flex-col items-center text-center">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-600 transition-all hover:bg-brand-500 hover:text-white dark:border-brand-400/20 dark:bg-brand-400/10 dark:text-brand-400 dark:hover:bg-brand-500 dark:hover:text-white"
          >
            <Sparkles size={14} className="animate-pulse" />
            Learn About Hashflow <ArrowRight size={12} />
          </Link>
          <h3 className="mt-2 text-base font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg">
            Hashflow — Blockchain Three-Way Verification Platform
          </h3>
        </div>

        {/* Bottom copyright / info row */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-200/60 pt-4 text-center text-xs text-slate-500 dark:border-slate-800/60 dark:text-slate-500 sm:w-full sm:flex-row">
          <div className="flex items-center gap-1.5 font-medium">
            <Code2 size={14} className="text-brand-500" />
            <span>Blockchain & Enterprise Systems</span>
          </div>
          <p className="font-semibold text-slate-600 dark:text-slate-400">
            Immutable Three-Way Match Engine & Fraud Prevention
          </p>
        </div>
      </div>
    </footer>
  );
}
