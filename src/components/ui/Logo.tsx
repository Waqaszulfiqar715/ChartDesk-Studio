import { Activity } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { site } from "@/config/site";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn(
        "group inline-flex items-center gap-3 rounded-md focus-visible:outline-none",
        className,
      )}
      aria-label={`${site.brand} home`}
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-signal/30 bg-ink-800 text-signal transition-colors group-hover:border-signal/60">
        <Activity className="h-4 w-4" strokeWidth={2.4} aria-hidden />
        <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-ember animate-pulse-line" aria-hidden />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-semibold tracking-tight text-mist-100">
          ChartDesk
        </span>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-mist-400">
          Studio
        </span>
      </span>
    </Link>
  );
}
