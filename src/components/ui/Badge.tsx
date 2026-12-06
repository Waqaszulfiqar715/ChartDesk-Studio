import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-hair bg-ink-800/60 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-mist-300",
        className,
      )}
    >
      {children}
    </span>
  );
}
