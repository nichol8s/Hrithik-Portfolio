"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { AdaptiveDpr, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Suspense, useEffect, useRef, type RefObject } from "react";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";
import { CinemaCamera } from "./CinemaCamera";
import { CameraActor } from "./CameraActor";
import type { ChapterAct, SharedSceneState } from "./SceneTimeline";
import { CameraFallback } from "./CameraFallback";

export default function CameraStageScene({
  state,
  onReady,
  onRenderedAct,
  onContextLost,
  onContextRestored,
}: {
  state: RefObject<SharedSceneState>;
  onReady: () => void;
  onRenderedAct?: (act: ChapterAct) => void;
  onContextLost: () => void;
  onContextRestored: () => void;
}) {
  const events = useRef<AbortController | null>(null);
  const lostRef = useRef(onContextLost);
  const restoredRef = useRef(onContextRestored);

  useEffect(() => {
    lostRef.current = onContextLost;
    restoredRef.current = onContextRestored;
  }, [onContextLost, onContextRestored]);

  useEffect(() => () => events.current?.abort(), []);

  return (
    <Canvas
      aria-label="Interactive three-dimensional cinema camera"
      style={{ pointerEvents: "none" }}
      dpr={[1, 1.5]}
      frameloop="always"
      shadows={false}
      camera={{ position: [0, 0.24, 9.6], fov: 32, near: 0.035, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      fallback={<CameraFallback failed />}
      onCreated={({ gl, invalidate }) => {
        gl.toneMapping = ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.15;
        gl.outputColorSpace = SRGBColorSpace;
        gl.domElement.style.pointerEvents = "none";
        events.current?.abort();
        events.current = new AbortController();
        gl.domElement.addEventListener(
          "webglcontextlost",
          ev => {
            ev.preventDefault();
            lostRef.current();
          },
          { signal: events.current.signal }
        );
        gl.domElement.addEventListener(
          "webglcontextrestored",
          () => {
            restoredRef.current();
            invalidate();
          },
          { signal: events.current.signal }
        );
      }}
    >
      <ambientLight intensity={0.28} color="#6c7856" />
      <directionalLight name="camera-key" position={[3.8, 5.4, 6.2]} intensity={2.8} color="#fff2dc" />
      <directionalLight name="camera-rim" position={[-4.5, 2.5, -2.5]} intensity={1.9} color="#e6a34f" />
      <directionalLight position={[4.5, -1.2, 2.8]} intensity={0.55} color="#568f91" />
      <Suspense fallback={null}>
        <Environment resolution={128} frames={1} environmentIntensity={0.95}>
          <Lightformer form="rect" position={[0, 5.4, 1.2]} rotation={[Math.PI / 2, 0, 0]} scale={[9.0, 4.2, 1]} intensity={3.4} color="#fff6e7" />
          <Lightformer form="rect" position={[-4.6, 1.5, 3.2]} rotation={[0, Math.PI / 3, 0]} scale={[1.8, 7.2, 1]} intensity={2.8} color="#e6a34f" />
          <Lightformer form="rect" position={[4.5, 1.2, 2.0]} rotation={[0, -Math.PI / 3, 0]} scale={[1.5, 6.0, 1]} intensity={2.1} color="#568f91" />
          <Lightformer form="rect" position={[0, 0.7, 6]} scale={[5.2, 0.8, 1]} intensity={2.4} color="#F2EEE5" />
        </Environment>
        <CameraActor state={state} onRendered={onReady} onRenderedAct={onRenderedAct}>
          <CinemaCamera />
        </CameraActor>
      </Suspense>
      <AdaptiveDpr pixelated />
      <RenderBudget />
      <MotionBudget state={state} />
    </Canvas>
  );
}

function RenderBudget() {
  const setDpr = useThree(s => s.setDpr);
  return <PerformanceMonitor onDecline={() => setDpr(1)} />;
}

function MotionBudget({ state }: { state: RefObject<SharedSceneState> }) {
  const setFrameloop = useThree(s => s.setFrameloop);
  const invalidate = useThree(s => s.invalidate);
  const get = useThree(s => s.get);

  useEffect(() => {
    let frame = 0;
    const sync = () => {
      const active = state.current.active && !document.hidden;
      const mode = !active
        ? "never"
        : document.documentElement.dataset.motion === "reduced"
        ? "demand"
        : "always";
      if (get().frameloop !== mode) setFrameloop(mode);
      if (active) invalidate();
    };
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };
    update();
    addEventListener("fv-motion-change", update);
    addEventListener("fv-camera-wake", update);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("fv-motion-change", update);
      removeEventListener("fv-camera-wake", update);
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [state, setFrameloop, invalidate, get]);

  return null;
}
