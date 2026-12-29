"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { CameraFallback } from "./CameraFallback";

const Scene = dynamic(() => import("./CameraScene"), {
  ssr: false,
  loading: () => <CameraFallback />,
});

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export type CameraProgress = {
  progress: number;
  active: boolean;
};

export function CameraExperience({ children }: { children: ReactNode }) {
  const story = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const state = useRef<CameraProgress>({ progress: 0, active: true });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const handleReady = useCallback(() => setReady(true), []);
  const handleError = useCallback(() => setFailed(true), []);
  const handleContextLost = useCallback(() => setContextLost(true), []);
  const handleContextRestored = useCallback(() => setContextLost(false), []);

  useEffect(() => {
    const area = story.current!;
    const view = stage.current!;
    const copy = area.querySelector(".hero-copy");
    const base = area.querySelector(".hero-base");
    let dispose = () => {};
    let cancelled = false;
    const visibility = new IntersectionObserver(([entry]) => {
      state.current.active = entry.isIntersecting && !document.hidden;
    });
    visibility.observe(area);
    const onVisibility = () => {
      state.current.active = !document.hidden && area.getBoundingClientRect().bottom > 0;
    };
    document.addEventListener("visibilitychange", onVisibility);

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: area, start: "top top", end: "bottom bottom",
            scrub: .35, invalidateOnRefresh: true,
          },
        });
        timeline.to(state.current, { progress: 1, duration: 1, ease: "none" }, 0);
        timeline.to([copy, base], { opacity: 0, y: -28, duration: .16 }, .11);
        timeline.to(view, { opacity: 0, duration: .09 }, .91);
        const captions = area.querySelectorAll(".camera-captions span");
        captions.forEach((caption, index) => {
          const start = [0, .18, .4, .7, .91][index];
          if (index > 0) timeline.fromTo(caption, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .04 }, start);
          if (index < captions.length - 1) timeline.to(caption, { opacity: 0, duration: .035 }, [ .16, .38, .68, .89 ][index]);
        });
        const chapter = area.nextElementSibling?.querySelector("h2");
        if (chapter) timeline.fromTo(chapter, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .09 }, .9);
      }, area);
      dispose = () => context.revert();
    });

    return () => {
      cancelled = true;
      dispose();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const showFallback = failed || contextLost || !ready;

  return (
    <div ref={story} className="camera-story">
      <div className="camera-sticky">
        <div ref={stage} className="camera-stage">
          {!failed && (
            <div style={{ width: "100%", height: "100%", opacity: contextLost ? 0 : 1 }}>
              <SceneBoundary onError={handleError}>
                <Scene
                  state={state}
                  onReady={handleReady}
                  onContextLost={handleContextLost}
                  onContextRestored={handleContextRestored}
                />
              </SceneBoundary>
            </div>
          )}
          {showFallback && (
            <div className="camera-fallback-overlay">
              <CameraFallback failed={failed || contextLost} />
            </div>
          )}
        </div>
        {children}
        <div className="camera-captions mono-meta" aria-hidden="true">
          {["01 · Capture", "02 · Macro Optics", "03 · Deconstruct", "04 · The Sensor", "05 · Behind the Frame"].map(label => <span key={label}>{label}</span>)}
        </div>
      </div>
    </div>
  );
}
