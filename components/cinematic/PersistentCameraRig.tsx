"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { Color, DirectionalLight, Group, MathUtils, Object3D, Vector3 } from "three";
import type { SharedCameraState } from "./PersistentCameraStage";

export function PersistentCameraRig({
  state,
  children,
}: {
  state: RefObject<SharedCameraState>;
  children: ReactNode;
}) {
  const rig = useRef<Group>(null);
  const { camera, scene } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const parts = useRef<Record<string, Object3D>>({});
  const target = useRef(new Vector3(0, 0, 0.25));
  const rimTarget = useRef(new Color("#DDA34F"));
  const explodeRef = useRef(0);
  const pxRef = useRef(1.32);
  const pyRef = useRef(0.0);
  const ryRef = useRef(-0.68);
  const rxRef = useRef(0.1);
  const distRef = useRef(8.8);
  const reduced = useRef(false);
  const clock = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const onMq = () => { reduced.current = mq.matches; };
    mq.addEventListener("change", onMq);

    rig.current?.traverse(obj => {
      if (obj.name) parts.current[obj.name] = obj;
    });

    const onMove = (ev: PointerEvent) => {
      if (reduced.current || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      pointer.current = {
        x: MathUtils.clamp(ev.clientX / window.innerWidth - 0.5, -0.5, 0.5),
        y: MathUtils.clamp(ev.clientY / window.innerHeight - 0.5, -0.5, 0.5),
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useFrame((_, delta) => {
    if (!state.current.active || document.hidden) return;
    const dt = Math.min(delta, 0.05);
    clock.current += dt;
    const t = clock.current;
    const { act, lensProgress, craftProgress, accentHex } = state.current;
    const mobile = window.innerWidth < 768;
    const portraitTablet = !mobile && window.innerWidth / Math.max(window.innerHeight, 1) < 1.05;
    const idle = reduced.current ? 0 : 1;
    const ease = reduced.current ? 1 : 1 - Math.exp(-dt * 5.0);

    // Base hero blocking
    let goalX = mobile ? 0 : portraitTablet ? 0.15 : 1.32;
    let goalY = mobile ? 0.55 : portraitTablet ? 1.55 : 0.0;
    let goalRx = 0.1;
    let goalRy = -0.68;
    let goalDist = mobile ? 17.5 : portraitTablet ? 14.2 : 8.8;
    let goalExplode = 0;
    let focusTurn = 0;
    let desiredRim = "#DDA34F";

    if (act === "lens-handoff") {
      // Continuous optical lens approach: rotates frontal, spins focus ring, pushes into front element!
      const lp = MathUtils.smoothstep(lensProgress, 0.02, 0.88);
      goalX = MathUtils.lerp(goalX, 0, lp);
      goalY = MathUtils.lerp(goalY, 0.02, lp);
      goalRx = MathUtils.lerp(0.1, 0.0, lp);
      goalRy = MathUtils.lerp(-0.68, -0.04, lp);
      goalDist = MathUtils.lerp(goalDist, mobile ? 5.6 : 4.15, lp);
      focusTurn = lp * 2.2;
      desiredRim = "#DDA34F";
    } else if (act === "craft") {
      // Smoothly glides open as the visitor scrolls through Meta Clutch!
      const openWave = Math.sin(Math.min(1, Math.max(0, craftProgress)) * Math.PI);
      goalX = mobile ? 0 : 2.15;
      goalY = mobile ? 0.2 : 0.1;
      goalRx = 0.12;
      goalRy = -0.78 - craftProgress * 0.22;
      goalDist = mobile ? 19.2 : 10.6;
      goalExplode = 0.35 + openWave * 0.6;
      desiredRim = accentHex || "#BC6748";
    } else if (act === "contact") {
      // Clean reassembled hero silhouette for the closing invitation
      goalX = mobile ? 0 : 1.45;
      goalY = mobile ? 0.45 : 0.0;
      goalRx = 0.08;
      goalRy = -0.62;
      goalDist = mobile ? 18.0 : 9.4;
      goalExplode = 0;
      desiredRim = "#DDA34F";
    }

    pxRef.current = MathUtils.lerp(pxRef.current, goalX, ease);
    pyRef.current = MathUtils.lerp(pyRef.current, goalY, ease);
    rxRef.current = MathUtils.lerp(rxRef.current, goalRx, ease);
    ryRef.current = MathUtils.lerp(ryRef.current, goalRy, ease);
    distRef.current = MathUtils.lerp(distRef.current, goalDist, ease);
    explodeRef.current = MathUtils.lerp(explodeRef.current, goalExplode, ease);

    const root = rig.current!;
    root.position.set(
      pxRef.current,
      pyRef.current + Math.sin(t * 0.35) * 0.02 * idle,
      0
    );
    root.rotation.set(
      rxRef.current + pointer.current.y * 0.04 * idle,
      ryRef.current + pointer.current.x * 0.08 * idle + Math.sin(t * 0.28) * 0.022 * idle,
      -0.03
    );

    const ex = explodeRef.current;
    const c = parts.current;
    if (c.barrel) {
      c.barrel.position.z = ex * 0.86;
      c.focus.position.z = ex * 0.94;
      c.focus.rotation.z = t * 0.05 * idle + focusTurn + ex * 0.25;
      c.apertureRing.position.z = ex * 0.6;
      c.apertureRing.rotation.z = -focusTurn * 0.35 - ex * 0.16;
      c.frontGlass.position.z = ex * 2.1;
      c.optics.position.z = ex * 1.48;
      c.opticA.position.z = ex * 1.02;
      c.opticB.position.z = ex * 0.54;
      c.iris.position.z = ex * 0.3;
      c.iris.rotation.z = focusTurn * 0.25;
      c.sensor.position.z = ex * -0.2;
      c.rear.position.z = ex * -0.82;
      c.handle.position.y = ex * 0.72;
      c.grip.position.x = ex * -0.62;
      c.panelLeft.position.x = ex * -1.16;
      c.panelRight.position.x = ex * 1.16;
    }

    camera.position.set(0, MathUtils.lerp(0.28, 0.04, Math.min(1, lensProgress)), distRef.current);
    camera.lookAt(target.current);

    const rim = scene.getObjectByName("camera-rim") as DirectionalLight | undefined;
    if (rim) {
      rimTarget.current.set(desiredRim);
      rim.color.lerp(rimTarget.current, Math.min(1, dt * 3));
    }
  });

  return <group ref={rig}>{children}</group>;
}
