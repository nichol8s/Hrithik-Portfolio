"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { AdaptiveDpr, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Suspense, useEffect, useRef, type RefObject } from "react";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";
import { CinemaCamera } from "./CinemaCamera";
import { PersistentCameraRig } from "./PersistentCameraRig";
import type { SharedCameraState } from "./PersistentCameraStage";
import { CameraFallback } from "./CameraFallback";

export default function PersistentCameraScene({
  state,
  onReady,
  onContextLost,
  onContextRestored,
}: {
  state: RefObject<SharedCameraState>;
  onReady: () => void;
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
      dpr={[1, 1.5]}
      frameloop="always"
      shadows={false}
      camera={{ position: [0, 0.3, 9.2], fov: 32, near: 0.035, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      fallback={<CameraFallback failed />}
      onCreated={({ gl, invalidate }) => {
        gl.toneMapping = ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
        gl.outputColorSpace = SRGBColorSpace;
        events.current?.abort();
        events.current = new AbortController();
        gl.domElement.addEventListener(
          "webglcontextlost",
          event => {
            event.preventDefault();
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
      <ambientLight intensity={0.22} color="#343D29" />
      <directionalLight name="camera-key" position={[-3.2, 5.2, 6]} intensity={2.45} color="#fff2de" />
      <directionalLight name="camera-rim" position={[4.2, 2.2, -3]} intensity={1.5} color="#DDA34F" />
      <directionalLight position={[-4.2, -1.0, 3.2]} intensity={0.95} color="#c2dad5" />
      <Suspense fallback={null}>
        <Environment resolution={128} frames={1} environmentIntensity={0.86}>
          <Lightformer form="rect" position={[0, 5.2, 1]} rotation={[Math.PI / 2, 0, 0]} scale={[8.5, 4, 1]} intensity={3.1} color="#fff4e3" />
          <Lightformer form="rect" position={[-4.2, 1.2, 3]} rotation={[0, Math.PI / 3, 0]} scale={[1.6, 7, 1]} intensity={2.4} color="#dcd6c9" />
          <Lightformer form="rect" position={[4.2, 1.1, -2]} rotation={[0, -Math.PI / 2, 0]} scale={[1.3, 5, 1]} intensity={1.6} color="#dda34f" />
          <Lightformer form="rect" position={[0, 0.8, 6]} scale={[5, 0.6, 1]} intensity={2.0} color="#f7f2e8" />
        </Environment>
        <PersistentCameraRig state={state}>
          <CinemaCamera onReady={onReady} />
        </PersistentCameraRig>
      </Suspense>
      <AdaptiveDpr pixelated />
      <RenderBudget />
    </Canvas>
  );
}

function RenderBudget() {
  const setDpr = useThree(s => s.setDpr);
  return <PerformanceMonitor onDecline={() => setDpr(1)} />;
}
