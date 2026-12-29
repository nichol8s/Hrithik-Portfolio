"use client";

import type { ReactNode } from "react";

export function ReplayTrigger({ children }: { children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("fv-replay-intro"))}
      className="mt-3 inline-flex items-center gap-2 bg-transparent border-0 p-0 text-[var(--amber)] meta-label cursor-pointer hover:text-[var(--ivory)] transition-colors"
    >
      {children}
    </button>
  );
}
