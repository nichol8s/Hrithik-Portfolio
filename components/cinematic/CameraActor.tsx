"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { Color, DirectionalLight, Group, MathUtils, Object3D, Vector3 } from "three";
import { resolveCameraPose, type ChapterAct, type SharedSceneState } from "./SceneTimeline";

export function CameraActor({
  state,
  children,
  onRendered,
  onRenderedAct,
}: {
  state: RefObject<SharedSceneState>;
  children: ReactNode;
  onRendered?: () => void;
  onRenderedAct?: (act: ChapterAct) => void;
}) {
  const reportFrame = useRef(0);
  const rendered = useRef(false);
  const rig = useRef<Group>(null);
  const parts = useRef<Record<string, Object3D>>({});
  const pointer = useRef({ x: 0, y: 0 });
  const clock = useRef(0);
  const lastReport = useRef(0);
  const lastAct = useRef<ChapterAct | null>(null);
  const { camera, scene, gl } = useThree();
  const target = useRef(new Vector3(0, 0, 0));
  const rimColor = useRef(new Color("#e8a54b"));

  useEffect(() => {
    rig.current?.traverse(o => {
      if (o.name) parts.current[o.name] = o;
    });
    const move = (e: PointerEvent) => {
      if (document.documentElement.dataset.motion === "reduced" || !matchMedia("(pointer:fine)").matches) return;
      pointer.current = {
        x: e.clientX / innerWidth - 0.5,
        y: e.clientY / innerHeight - 0.5,
      };
    };
    addEventListener("pointermove", move, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(reportFrame.current);
    };
  }, []);

  useFrame((_, delta) => {
    const s = state.current;
    const root = rig.current;
    if (!s.active || !root || document.hidden) return;

    clock.current += Math.min(delta, 0.1);
    const t = clock.current;
    const mobile = innerWidth < 768;
    const goal = resolveCameraPose(s, mobile, !mobile && innerWidth / innerHeight < 1.05);

    const fit = (d: NonNullable<SharedSceneState["dock"]>, wide: boolean, distance = goal.dist) => {
      const height = 2 * Math.tan((32 * Math.PI) / 360) * distance;
      const width = (height * innerWidth) / innerHeight;
      return {
        x: (d.x - 0.5) * width,
        y: (0.5 - d.y) * height,
        scale:
          Math.min((d.width * width) / (wide ? 6.3 : 3.8), (d.height * height) / (wide ? 5.1 : 3.7)) *
          (!mobile && (s.act === "hero" || s.act === "intro" || s.act === "focus") ? 0.98 : 0.86),
      };
    };

    if (s.dock) {
      const f = fit(s.dock, s.act === "craft" || s.act === "process");
      goal.x = f.x;
      goal.y = f.y;
      goal.scale = f.scale;
    }
    if (s.act === "focus" && s.homeDock) {
      const distance = mobile ? 14 : innerWidth / innerHeight < 1.05 ? 13 : 10.5;
      const f = fit(s.homeDock, false, distance);
      const q = MathUtils.smoothstep(s.lensProgress, 0, 0.5);
      goal.x = f.x * (1 - q);
      goal.y = f.y * (1 - q);
      goal.scale = f.scale + (1 - f.scale) * q;
    }
    if (s.act === "intro" && s.homeDock) {
      const f = fit(s.homeDock, false);
      const q = MathUtils.smoothstep(s.introProgress, 0.72, 1);
      goal.x = f.x * q;
      goal.y = f.y * q;
      goal.scale = 1 + (f.scale - 1) * q;
    }

    const idle = !s.reduced && s.act === "hero" ? 1 : 0;
    root.position.set(goal.x, goal.y + Math.sin(t * 0.4) * 0.018 * idle, 0);
    root.rotation.set(
      goal.rx + pointer.current.y * 0.055 * idle,
      goal.ry + pointer.current.x * 0.12 * idle + Math.sin(t * 0.25) * 0.02 * idle,
      goal.rz
    );
    root.scale.setScalar(goal.scale);

    const ex = goal.explode;
    const c = parts.current;
    const z: Record<string, number> = {
      barrel: 0.9,
      focus: 1,
      apertureRing: 0.62,
      frontGlass: 2.15,
      optics: 1.5,
      opticA: 1.05,
      opticB: 0.56,
      iris: 0.32,
      sensor: -0.22,
      rear: -0.84,
    };
    for (const [name, distance] of Object.entries(z)) {
      if (c[name]) c[name].position.z = ex * distance;
    }
    if (c.focus) c.focus.rotation.z = goal.focusTurn + Math.sin(t * 0.18) * 0.035 * idle;
    if (c.apertureRing) c.apertureRing.rotation.z = -goal.focusTurn * 0.4 - ex * 0.2;
    if (c.iris) {
      c.iris.rotation.z = goal.focusTurn * 0.32;
      c.iris.scale.set(goal.aperture, goal.aperture, 1);
    }
    if (c.handle) c.handle.position.y = ex * 0.74;
    if (c.grip) c.grip.position.x = -ex * 0.64;
    if (c.panelLeft) c.panelLeft.position.x = -ex * 1.2;
    if (c.panelRight) c.panelRight.position.x = ex * 1.2;

    camera.position.set(0, 0, goal.dist);
    camera.lookAt(target.current);

    const rim = scene.getObjectByName("camera-rim") as DirectionalLight | undefined;
    if (rim) {
      rimColor.current.set(goal.rimHex);
      rim.color.copy(rimColor.current);
      rim.position.x = -4.5 + Math.sin(t * 0.22) * 0.8 * idle;
    }
    const key = scene.getObjectByName("camera-key") as DirectionalLight | undefined;
    if (key) key.intensity = goal.keyIntensity;

    const actJustChanged = lastAct.current !== s.act;
    lastAct.current = s.act;

    if (actJustChanged || lastReport.current === 0 || t - lastReport.current > 0.12) {
      lastReport.current = t;
      const element = document.querySelector<HTMLElement>(".camera-narrative-stage");
      const currentAct = s.act;
      const snapshot = {
        act: currentAct,
        progress: currentAct === "intro" ? s.introProgress : currentAct === "focus" ? s.lensProgress : s.chapterProgress,
        position: root.position.toArray(),
        rotation: [root.rotation.x, root.rotation.y, root.rotation.z],
        scale: root.scale.x,
        explode: ex,
        aperture: goal.aperture,
        focus: c.focus?.rotation.z,
        frontGlass: c.frontGlass?.position.z,
        panelLeft: c.panelLeft?.position.x,
        triangles: gl.info.render.triangles,
        calls: gl.info.render.calls,
      };
      cancelAnimationFrame(reportFrame.current);
      reportFrame.current = requestAnimationFrame(() => {
        snapshot.triangles = gl.info.render.triangles;
        snapshot.calls = gl.info.render.calls;
        if (element?.isConnected) element.dataset.pose = JSON.stringify(snapshot);
        if (!rendered.current && snapshot.triangles > 10000) {
          rendered.current = true;
          onRendered?.();
        }
        // Release opacity gate ONLY after R3F has finished rendering the new act's frame!
        onRenderedAct?.(currentAct);
      });
    }
  });

  return (
    <group ref={rig} name="narrativeCamera">
      {children}
    </group>
  );
}
