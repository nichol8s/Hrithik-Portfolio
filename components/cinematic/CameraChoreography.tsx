"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { DirectionalLight, Group, MathUtils, Object3D, Vector3 } from "three";
import type { CameraProgress } from "./CameraExperience";

const smooth = (from: number, to: number, value: number) => MathUtils.smoothstep(value, from, to);

export function CameraChoreography({ state, children }: {
  state: RefObject<CameraProgress>; children: ReactNode;
}) {
  const rig = useRef<Group>(null);
  const { camera, invalidate, gl } = useThree();
  const entrance = useRef(0);
  const clock = useRef(0);
  const reduced = useRef(false);
  const pointer = useRef({ x: 0, y: 0 });
  const parts = useRef<Record<string, Object3D>>({});
  const target = useRef(new Vector3());

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = media.matches;
    if (reduced.current) entrance.current = 1;
    const onMotion = () => {
      reduced.current = media.matches;
      if (reduced.current) entrance.current = 1;
      invalidate();
    };
    media.addEventListener("change", onMotion);

    rig.current!.traverse(object => {
      if (object.name) parts.current[object.name] = object;
    });
    const move = (event: PointerEvent) => {
      if (reduced.current || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const rect = gl.domElement.getBoundingClientRect();
      pointer.current = {
        x: MathUtils.clamp((event.clientX-rect.left)/rect.width-.5, -.5, .5),
        y: MathUtils.clamp((event.clientY-rect.top)/rect.height-.5, -.5, .5),
      };
    };
    const leave = () => { pointer.current = { x: 0, y: 0 }; };
    const region = gl.domElement.parentElement!;
    region.addEventListener("pointermove", move);
    region.addEventListener("pointerleave", leave);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        state.current.active = true;
        invalidate();
      }
    });
    observer.observe(region);
    const visible = () => { if (!document.hidden) invalidate(); };
    document.addEventListener("visibilitychange", visible);
    return () => {
      media.removeEventListener("change", onMotion);
      region.removeEventListener("pointermove", move);
      region.removeEventListener("pointerleave", leave);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visible);
    };
  }, [gl, invalidate, state]);

  useFrame(({ gl: renderer, size, scene }, delta) => {
    if (!state.current.active || document.hidden) return;
    invalidate();
    const dt = Math.min(delta, .05);
    clock.current += dt;
    const t = clock.current;
    const p = state.current.progress;
    const isReduced = reduced.current;
    if (isReduced) {
      entrance.current = 1;
    } else if (!document.querySelector(".intro[open]")) {
      entrance.current = Math.min(1, entrance.current + dt/1.45);
    }
    const intro = smooth(0, 1, entrance.current);
    const focus = smooth(.15, .36, p);
    const explode = smooth(.38, .65, p);
    const align = smooth(.66, .79, p);
    const travel = smooth(.69, .92, p);
    // Clear inner barrel/rear element/iris smoothly past the camera so the sensor package is cleanly framed.
    const clearOptics = smooth(.75, .9, p);
    const aspect = size.width / Math.max(size.height, 1);
    const mobile = size.width < 700;
    const tabletScale = !mobile && aspect < 1.05
      ? MathUtils.lerp(1.42, 1, MathUtils.clamp((aspect - .72) / .33, 0, 1))
      : 1;
    const root = rig.current!;
    const resting = isReduced ? 0 : (1-focus) * intro;
    const drift = Math.sin(t*.23) * .017 * resting;

    root.rotation.set(
      MathUtils.lerp(.12, 0, focus) + pointer.current.y*.035*resting,
      MathUtils.lerp(-.74, -.035, focus) - (mobile ? .34 : .52)*explode*(1-align)
        - (1-intro)*.22 + pointer.current.x*.07*resting + drift,
      MathUtils.lerp(-.08, 0, focus),
    );
    const heroOffsetX = mobile ? .02 : (aspect < 1.05 ? .14 : 1.02);
    const heroOffsetY = mobile
      ? (size.height < 640 ? .42 : .24)
      : (aspect < 1.05 ? .34 : .06);
    root.position.set(
      MathUtils.lerp(heroOffsetX, 0, focus),
      MathUtils.lerp(heroOffsetY, 0, focus) + Math.sin(t*.31)*.015*resting,
      0,
    );
    const controls = parts.current;
    if (controls.barrel) {
      controls.barrel.position.z = explode*.88 + clearOptics*2.1;
      controls.focus.position.z = explode*.96 + clearOptics*2.2;
      controls.apertureRing.position.z = explode*.62 + clearOptics*1.9;
      controls.frontGlass.position.z = explode*2.25 + clearOptics*1.4;
      controls.optics.position.z = explode*1.6 + clearOptics*1.6;
      controls.opticA.position.z = explode*1.08 + clearOptics*1.85;
      controls.opticB.position.z = explode*.58 + clearOptics*2.15;
      controls.focus.rotation.z = explode*.12;
      controls.apertureRing.rotation.z = explode*-.09;
      controls.iris.position.z = explode*.34 + clearOptics*2.1;
      controls.iris.rotation.z = explode*-.15;
      controls.sensor.position.z = explode*-.22;
      controls.rear.position.z = explode*-.86;
      controls.handle.position.y = explode*.78;
      controls.grip.position.x = explode*-.66;
      controls.panelLeft.position.x = explode*-1.18;
      controls.panelRight.position.x = explode*1.18;
      // Bulkhead and mount step aside cleanly before the optical traversal reveals the sensor package.
      controls.body.position.x = smooth(.67, .82, p) * -2.1;
      controls.lensMount.position.x = smooth(.7, .82, p) * -1.8;
    }

    // End cleanly in front of the CMOS sensor package (world face Z ≈ -0.37) so the entire die, ceramic frame & gold pins read clearly.
    const startDist = (mobile ? (size.height < 640 ? 20.5 : 18.2) : 9.1) * tabletScale;
    const focusDist = (mobile ? 9.2 : 6.15) * tabletScale;
    const endDist = (mobile ? 2.65 : 1.48) * (tabletScale > 1 ? MathUtils.lerp(1, 1.35, (tabletScale - 1) / .42) : 1);
    const baseDist = MathUtils.lerp(startDist, focusDist, focus) + explode * (mobile ? 8.2 : 5.2 * tabletScale);
    const distance = MathUtils.lerp(baseDist, endDist, travel);

    camera.position.set(0, MathUtils.lerp(mobile ? .15 : .36, -.08, travel), distance);
    target.current.set(0, MathUtils.lerp(mobile ? -.04 : .28, -.08, Math.max(focus, travel)), MathUtils.lerp(.5, -.37, travel));
    camera.lookAt(target.current);
    renderer.domElement.style.opacity = String(smooth(0, .65, intro));
    const key = scene.getObjectByName("camera-key") as DirectionalLight | undefined;
    const rim = scene.getObjectByName("camera-rim") as DirectionalLight | undefined;
    if (key) {
      const breathe = isReduced ? 1 : (1 + .025*Math.sin(t*.21));
      key.intensity = (.16 + smooth(.12, 1, intro)*2.3) * breathe;
      key.position.x = -3 + (isReduced ? 0 : Math.sin(t*.17)*.35);
    }
    if (rim) rim.intensity = .2 + smooth(0, .5, intro)*1.2;
  });

  return <group ref={rig}>{children}</group>;
}
