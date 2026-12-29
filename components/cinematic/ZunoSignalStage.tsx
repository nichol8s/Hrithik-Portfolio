"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function ZunoSignalStage({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.active = "true";
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        el.dataset.active = entry.isIntersecting ? "true" : "false";
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="zuno-signal-stage" data-active="false">
      {/* Subtle lime communication wave lines radiating behind the original logo */}
      <div className="zuno-waves" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="zuno-logo-frame">
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={1157}
          priority={priority}
          sizes="(max-width: 960px) 90vw, 460px"
          className="w-full h-auto object-contain block"
        />
      </div>
    </div>
  );
}
