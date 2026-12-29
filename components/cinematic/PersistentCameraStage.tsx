"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { CameraFallback } from "./CameraFallback";

const Scene = dynamic(() => import("./PersistentCameraScene"), {
  ssr: false,
  loading: () => null,
});

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export type SharedCameraState = {
  act: "hero" | "lens-handoff" | "craft" | "contact" | "hidden";
  lensProgress: number;   // continuous 0 -> 1 through Hero -> About optical lens approach
  craftProgress: number;  // continuous 0 -> 1 through Meta Clutch exploded showcase
  accentHex: string;
  active: boolean;
};

export function PersistentCameraStage() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const state = useRef<SharedCameraState>({
    act: isHome ? "hero" : "hidden",
    lensProgress: 0,
    craftProgress: 0,
    accentHex: "#DDA34F",
    active: true,
  });

  const stageRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const handleReady = useCallback(() => setReady(true), []);
  const handleError = useCallback(() => setFailed(true), []);
  const handleContextLost = useCallback(() => setContextLost(true), []);
  const handleContextRestored = useCallback(() => setContextLost(false), []);

  useEffect(() => {
    const syncAct = () => {
      if (!isHome) {
        state.current.act = "hidden";
        if (stageRef.current) stageRef.current.style.opacity = "0";
        return;
      }

      const vh = window.innerHeight;
      const heroEl = document.getElementById("hero");
      const craftEl = document.getElementById("craft");
      const contactEl = document.getElementById("contact");

      let nextAct: SharedCameraState["act"] = "hidden";
      let opacity = 0;

      if (heroEl) {
        const hr = heroEl.getBoundingClientRect();
        // Continuous lens approach as hero scrolls up into About
        const lp = Math.min(1, Math.max(0, -hr.top / Math.max(1, vh * 0.92)));
        state.current.lensProgress = lp;
        if (hr.bottom > vh * 0.08) {
          nextAct = lp > 0.08 ? "lens-handoff" : "hero";
          opacity = lp > 0.72 ? Math.max(0, (1 - lp) / 0.28) : 1;
        }
      }

      if (nextAct === "hidden" && craftEl) {
        const cr = craftEl.getBoundingClientRect();
        const cp = Math.min(1, Math.max(0, (vh - cr.top) / Math.max(1, cr.height + vh * 0.6)));
        state.current.craftProgress = cp;
        if (cr.top < vh * 0.85 && cr.bottom > vh * 0.15) {
          nextAct = "craft";
          const enter = Math.min(1, (vh * 0.85 - cr.top) / (vh * 0.35));
          const leave = Math.min(1, (cr.bottom - vh * 0.15) / (vh * 0.35));
          opacity = Math.max(0, Math.min(enter, leave) * 0.95);
        }
      }

      if (nextAct === "hidden" && contactEl) {
        const tr = contactEl.getBoundingClientRect();
        if (tr.top < vh * 0.88) {
          nextAct = "contact";
          opacity = Math.min(1, Math.max(0, (vh * 0.88 - tr.top) / (vh * 0.35)));
        }
      }

      state.current.act = nextAct;
      if (stageRef.current) {
        stageRef.current.style.opacity = !ready || contextLost ? "0" : String(opacity);
      }
    };

    const onAccent = (ev: Event) => {
      const custom = ev as CustomEvent<string>;
      if (custom.detail) state.current.accentHex = custom.detail;
    };
    const onVisibility = () => {
      state.current.active = !document.hidden;
    };

    syncAct();
    window.addEventListener("scroll", syncAct, { passive: true });
    window.addEventListener("resize", syncAct);
    window.addEventListener("fv-accent", onAccent);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("scroll", syncAct);
      window.removeEventListener("resize", syncAct);
      window.removeEventListener("fv-accent", onAccent);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [isHome, ready, contextLost]);

  const showFallback = isHome && (failed || contextLost);

  return (
    <>
      {isHome && <div className="hero-bg-layer" aria-hidden="true" />}
      <div
        ref={stageRef}
        className="actor-stage"
        aria-hidden="true"
        style={{ opacity: isHome && ready && !contextLost ? 1 : 0 }}
      >
        {!failed && (
          <SceneBoundary onError={handleError}>
            <Scene
              state={state}
              onReady={handleReady}
              onContextLost={handleContextLost}
              onContextRestored={handleContextRestored}
            />
          </SceneBoundary>
        )}
      </div>
      {showFallback && (
        <div className="actor-stage" style={{ opacity: 1 }}>
          <CameraFallback failed />
        </div>
      )}
    </>
  );
}
