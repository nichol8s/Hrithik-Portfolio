"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function PortraitAperture({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.style.clipPath = "circle(100% at 50% 50%)";
      if (imgRef.current) {
        imgRef.current.style.transform = "scale(1)";
        imgRef.current.style.filter = "none";
      }
      return;
    }

    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when frame enters bottom, 1 once centered/above 38% of viewport
      const raw = (vh - r.top) / (vh * 0.72);
      const t = Math.min(1, Math.max(0, raw));
      const eased = 1 - Math.pow(1 - t, 3);
      const radius = 26 + eased * 82; // circular lens iris opens seamlessly onto full 3:2 frame
      const scale = 1.12 - eased * 0.12;
      const blur = Math.max(0, (1 - eased) * 5);

      el.style.clipPath = `circle(${radius}% at 50% 48%)`;
      if (imgRef.current) {
        imgRef.current.style.transform = `scale(${scale})`;
        imgRef.current.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : "none";
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = String(Math.max(0, (1 - eased) * 0.9));
        ringRef.current.style.transform = `scale(${0.75 + eased * 0.45}) rotate(${eased * 22}deg)`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="portrait-aperture-wrap">
      <div ref={frameRef} className="about-photo">
        <Image
          ref={imgRef}
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 960px) 100vw, 48vw"
          priority
          style={{ objectFit: "cover", objectPosition: "48% 18%" }}
        />
      </div>
      <div ref={ringRef} className="portrait-aperture-ring" aria-hidden="true" />
    </div>
  );
}
