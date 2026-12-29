"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MobileNavigation } from "./MobileNavigation";

const items: [string, string][] = [
  ["About", "about"],
  ["Experience", "craft"],
  ["ZUNO", "zuno"],
  ["Work", "work"],
  ["Published", "published"],
  ["Contact", "contact"],
];

export function Header() {
  const pathname = usePathname();
  const [theme, setTheme] = useState("dark");
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sync = () => {
      let next = "dark";
      let id = "";
      document.querySelectorAll<HTMLElement>("[data-nav-theme]").forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top <= 86 && r.bottom > 86) {
          next = el.dataset.navTheme || "dark";
          id = el.id;
        }
      });
      setTheme(next);
      setActive(id);
      setScrolled(window.scrollY > 40);
    };
    const frame = requestAnimationFrame(sync);
    addEventListener("scroll", sync, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", sync);
    };
  }, [pathname]);

  const links = items.map(([label, id]) => (
    <Link
      key={id}
      href={`/#${id}`}
      data-active={id === active || (id === "published" && active === "capabilities") ? "true" : undefined}
    >
      {label}
    </Link>
  ));

  return (
    <header className="frame-header dc-header" data-theme={theme} data-scrolled={scrolled ? "true" : "false"}>
      <Link className="personal-wordmark dc-wordmark" href="/#hero" aria-label="Hrithik Syam home">
        <span className="dc-brand-dot" aria-hidden="true" />
        Hrithik Syam<span className="dc-period">.</span>
      </Link>
      <nav className="frame-desktop-nav" aria-label="Main">
        {links}
      </nav>
      <MobileNavigation>{links}</MobileNavigation>
    </header>
  );
}
