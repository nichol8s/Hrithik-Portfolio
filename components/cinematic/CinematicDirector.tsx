"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { media } from "@/data/media";
import type { ChapterAct, SharedSceneState } from "./SceneTimeline";

const Scene = dynamic(() => import("./CameraStageScene"), { ssr: false, loading: () => null });

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

const smoothstep = (n: number, a: number, b: number) => {
  const t = Math.max(0, Math.min(1, (n - a) / Math.max(0.0001, b - a)));
  return t * t * (3 - 2 * t);
};

export function CinematicDirector() {
  const pathname = usePathname();
  const state = useRef<SharedSceneState>({
    act: "hero",
    introProgress: 0,
    chapterProgress: 0,
    lensProgress: 0,
    craftProgress: 0,
    craftAccent: "#e8a54b",
    craftIndex: 0,
    contactProgress: 0,
    active: true,
    reduced: false,
  });

  const stage = useRef<HTMLDivElement>(null);
  const fallback = useRef<HTMLDivElement>(null);
  const intro = useRef(false);
  const paintedAct = useRef<ChapterAct | null>(null);
  const targetOpacity = useRef(1);
  const syncFn = useRef<(() => void) | null>(null);

  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const signalReady = useCallback(() => {
    setReady(true);
    document.documentElement.dataset.camera = "ready";
    window.dispatchEvent(new Event("fv-camera-ready"));
  }, []);

  const signalFailure = useCallback(() => {
    setFailed(true);
    document.documentElement.dataset.webgl = "fallback";
    document.documentElement.dataset.camera = "fallback";
    window.dispatchEvent(new Event("fv-camera-ready"));
  }, []);

  // Only reveal opacity AFTER CameraActor has actually rendered a frame at the target act!
  const onRenderedAct = useCallback((act: ChapterAct) => {
    paintedAct.current = act;
    const el = stage.current;
    if (!el || act !== state.current.act) return;
    el.style.opacity = String(Math.max(0, targetOpacity.current));
  }, []);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      const el = stage.current;
      if (!el) return;
      const prevAct = state.current.act;
      let act: ChapterAct = "hidden";
      let opacity = 0;
      let dock: HTMLElement | null = null;
      let p = 0;

      state.current.reduced = document.documentElement.dataset.motion === "reduced";

      if (pathname === "/") {
        const hero = document.getElementById("hero");
        const hr = hero?.getBoundingClientRect();

        if (hr && hr.bottom > 24) {
          // During Phase 10 intro, keep the homepage camera preloaded & calm at its exact settled "hero" pose underneath the opaque overlay.
          p = intro.current ? 0 : Math.max(0, Math.min(1, -hr.top / (innerHeight * 0.92)));
          state.current.lensProgress = p;
          if (!intro.current && !state.current.reduced && p > 0.025) {
            // Smooth continuous exit into About — no hard cliff at p > 0.9!
            act = p >= 0.97 ? "about" : "focus";
            opacity = act === "about" ? 0 : 1 - smoothstep(p, 0.74, 0.96);
          } else {
            act = "hero";
            opacity = intro.current ? 1 : Math.max(0, Math.min(1, hr.bottom / (innerHeight * 0.35)));
            dock = document.getElementById("hero-camera-dock");
          }
        } else {
          const areas: [string, ChapterAct, string][] = [
            ["craft", "craft", "craft-camera-dock"],
            ["zuno", "process", "process-camera-dock"],
            ["work", "capture", "capture-camera-dock"],
            ["contact", "contact", "contact-camera-dock"],
          ];
          for (const [id, chapter, dockId] of areas) {
            const section = document.getElementById(id);
            const candidate = document.getElementById(dockId);
            if (!section || !candidate) continue;
            const r = candidate.getBoundingClientRect();
            const sr = section.getBoundingClientRect();
            if (r.bottom > 90 && r.top < innerHeight - 16) {
              act = chapter;
              dock = candidate;
              p = Math.max(0, Math.min(1, (innerHeight * 0.25 - sr.top) / Math.max(1, sr.height - innerHeight * 0.6)));
              if (chapter === "craft" && innerWidth < 768) {
                p = Math.max(0, Math.min(1, (innerHeight * 0.8 - sr.top) / (innerHeight * 0.8)));
              }
              if (chapter === "contact") {
                p = Math.max(0, Math.min(1, (innerHeight * 0.75 - sr.top) / (innerHeight * 0.55)));
              }
              const enterFade = smoothstep(innerHeight - r.top, 16, 150);
              const exitFade = smoothstep(r.bottom - 86, 0, 120);
              opacity = Math.min(enterFade, exitFade);
              break;
            }
          }
        }
      }

      const homeRect = document.getElementById("hero-camera-dock")?.getBoundingClientRect();
      state.current.homeDock = homeRect
        ? {
            x: (homeRect.left + homeRect.width / 2) / innerWidth,
            y: (homeRect.top + homeRect.height / 2) / innerHeight,
            width: homeRect.width / innerWidth,
            height: homeRect.height / innerHeight,
          }
        : undefined;

      state.current.act = act;
      state.current.chapterProgress = p;
      state.current.craftProgress = p;
      state.current.contactProgress = p;

      const shouldBeActive = opacity > 0.002 && act !== "hidden" && act !== "about" && !document.hidden;
      const wasActive = state.current.active;
      state.current.active = shouldBeActive;

      const d = dock?.getBoundingClientRect();
      state.current.dock = d
        ? {
            x: (d.left + d.width / 2) / innerWidth,
            y: (d.top + d.height / 2) / innerHeight,
            width: d.width / innerWidth,
            height: d.height / innerHeight,
          }
        : undefined;

      const actChanged = act !== prevAct;
      const needsFreshFrame =
        shouldBeActive &&
        (paintedAct.current !== act || (actChanged && !wasActive));

      targetOpacity.current = shouldBeActive ? opacity : 0;

      // Update optical veils & clipping paths synchronously with scroll (zero lagged CSS transition!)
      const focusVeil =
        act === "focus"
          ? smoothstep(state.current.lensProgress, 0.025, 0.22) * (1 - smoothstep(state.current.lensProgress, 0.72, 0.94))
          : 0;
      el.style.setProperty("--focus-curtain", String(focusVeil));
      el.style.setProperty("--camera-intro-light", String(Math.max(0, Math.min(1, (state.current.introProgress - 0.02) / 0.1))));
      el.style.setProperty("--intro-curtain", String(1 - smoothstep(state.current.introProgress, 0.72, 0.98)));

      el.dataset.act = act;
      el.dataset.ready = String(ready);

      // Hold opacity at 0 while the GPU paints the fresh pose — eliminates ALL 1-frame stale flashes!
      if (!shouldBeActive || needsFreshFrame) {
        el.style.opacity = "0";
      } else {
        el.style.opacity = String(opacity);
      }

      if (actChanged || (!wasActive && shouldBeActive)) {
        window.dispatchEvent(new Event("fv-camera-wake"));
      }

      el.style.clipPath = d
        ? `inset(${Math.max(0, d.top)}px ${Math.max(0, innerWidth - d.right)}px ${Math.max(0, innerHeight - d.bottom)}px ${Math.max(0, d.left)}px)`
        : "none";

      const iris = act === "focus" ? Math.max(0, (state.current.lensProgress - 0.7) / 0.3) * Math.max(innerWidth, innerHeight) * 1.25 : 0;
      el.style.maskImage = iris > 0 ? `radial-gradient(circle at 50% 50%, transparent ${iris}px, #000 ${iris + 3}px)` : "none";

      if (fallback.current) {
        fallback.current.style.left = d ? `${d.left}px` : "0";
        fallback.current.style.top = d ? `${d.top}px` : "0";
        fallback.current.style.width = d ? `${d.width}px` : "100%";
        fallback.current.style.height = d ? `${d.height}px` : "100%";
      }

      const hero = document.getElementById("hero");
      hero?.style.setProperty("--hero-exit", String(Math.min(1, state.current.lensProgress * 2.5)));
      document.documentElement.dataset.cameraAct = act;
    };

    syncFn.current = sync;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(sync);
    };
    const progress = (event: Event) => {
      const e = event as CustomEvent<{ progress: number; active: boolean }>;
      intro.current = e.detail.active;
      state.current.introProgress = e.detail.progress;
      sync();
    };
    const brand = (event: Event) => {
      const e = event as CustomEvent<{ accent: string; index: number }>;
      state.current.craftAccent = e.detail.accent;
      state.current.craftIndex = e.detail.index;
      window.dispatchEvent(new Event("fv-camera-wake"));
    };

    sync();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    addEventListener("fv-intro-progress", progress);
    addEventListener("fv-intro-complete", update);
    addEventListener("fv-motion-change", update);
    addEventListener("fv-brand-accent", brand);
    document.addEventListener("visibilitychange", update);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      removeEventListener("fv-intro-progress", progress);
      removeEventListener("fv-intro-complete", update);
      removeEventListener("fv-motion-change", update);
      removeEventListener("fv-brand-accent", brand);
      document.removeEventListener("visibilitychange", update);
    };
  }, [pathname, ready]);

  return (
    <div ref={stage} className="actor-stage camera-narrative-stage" data-act="hero" aria-hidden="true">
      <div className="camera-focus-veil" />
      {pathname === "/" && !failed && (
        <SceneBoundary onError={signalFailure}>
          <Scene
            state={state}
            onReady={signalReady}
            onRenderedAct={onRenderedAct}
            onContextLost={signalFailure}
            onContextRestored={signalReady}
          />
        </SceneBoundary>
      )}
      <div ref={fallback} className="camera-image-fallback" data-visible={!ready || failed ? "true" : "false"}>
        <Image src={media.cameraFallback} alt="" fill sizes="(max-width:767px) 100vw, 55vw" priority unoptimized />
        <span>{failed ? "Optical edition / 3D unavailable" : "Preparing the optics"}</span>
      </div>
    </div>
  );
}
