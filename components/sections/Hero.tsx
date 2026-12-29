"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { media } from "@/data/media";
import { profile } from "@/data/profile";
import { MotionPreference } from "../ui/MotionPreference";
import { ReplayTrigger } from "../ui/ReplayTrigger";

export function Hero() {
  const atmosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = atmosRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      if (document.documentElement.dataset.motion === "reduced" || !matchMedia("(pointer:fine)").matches) return;
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      el.style.setProperty("--dc-px", `${nx * 14}px`);
      el.style.setProperty("--dc-py", `${ny * 10}px`);
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section id="hero" className="creator-hero camera-hero dc-hero" data-nav-theme="dark">
      {/* Studio light preserved untouched for the homepage camera + subtle surrounding atmosphere */}
      <div className="studio-light" aria-hidden="true" />
      <div ref={atmosRef} className="dc-hero-atmos" aria-hidden="true">
        <div className="dc-grid-rule" />
        <div className="dc-index-mark">01 / 07</div>
        <div className="dc-corner dc-corner--tl" />
        <div className="dc-corner dc-corner--bl" />
        <div className="dc-ambient-warm" />
      </div>

      <div className="creator-copy">
        <p className="hero-eyebrow hero-detail">
          <span className="dc-eyebrow-pip" aria-hidden="true" />
          Through the lens / Ideas in motion
        </p>
        <h1 className="creator-name" tabIndex={-1}>
          <span>HRITHIK</span>
          <span>
            SYAM<span className="name-stop">.</span>
          </span>
        </h1>
        <div className="hero-detail hero-support">
          <p className="creator-discipline">
            Creative strategy.
            <br />
            Media. Storytelling.
          </p>
          <p className="creator-description">
            Turning ideas into meaningful
            <br className="desktop-break" /> visual communication.
          </p>
          <div className="creator-actions">
            <a href="#work" className="line-action dc-cta-primary">
              <span>Explore work</span>
              <ArrowUpRight size={17} aria-hidden />
            </a>
            <a
              className="quiet-action dc-cta-cv"
              href={profile.contact.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              View CV <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* SACRED HOMEPAGE CAMERA DOCK — exact Phase 8 position, scale, lighting, and geometry preserved */}
      <div id="hero-camera-dock" className="hero-camera-dock" aria-label="Interactive cinema camera">
        <noscript>
          <Image src={media.cameraFallback} alt="Detailed cinema camera" fill sizes="55vw" unoptimized />
        </noscript>
      </div>

      <div className="hero-bottom hero-detail">
        <a href="#about" className="dc-scroll-cue">
          <span>Scroll to explore the lens</span>
          <ArrowDown size={14} aria-hidden />
        </a>
        <div className="hero-playback">
          <MotionPreference />
          <ReplayTrigger>Replay intro ↻</ReplayTrigger>
        </div>
      </div>
    </section>
  );
}
