"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";

export function MobileNavigation({ children }: { children: React.ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const panel = menu.current!;
    const desktop = window.matchMedia("(min-width: 768px)");
    function close() {
      panel.open = false;
    }
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <details className="mobile" ref={menu} onKeyDown={event => {
      if (event.key === "Escape") {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }
    }} onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
        event.currentTarget.open = false;
      }
    }}>
      <summary aria-label="Navigation menu"><Menu aria-hidden /><X aria-hidden /></summary>
      <nav aria-label="Mobile" onClick={() => { menu.current!.open = false; }}>{children}</nav>
    </details>
  );
}
