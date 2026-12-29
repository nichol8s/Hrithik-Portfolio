"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import { FrontSide, Mesh, MeshPhysicalMaterial, MeshStandardMaterial } from "three";
import { media } from "@/data/media";

export function CinemaCamera({ onReady }: { onReady?: () => void }) {
  const { scene } = useGLTF(media.cameraModel, false, false);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    const materials = new Map<string, MeshStandardMaterial>();
    clone.traverse(object => {
      if (!(object instanceof Mesh)) return;
      const source = object.material as MeshStandardMaterial;
      if (!materials.has(source.uuid)) {
        let material: MeshStandardMaterial;
        if (source.name === "Optical coating") {
          material = new MeshPhysicalMaterial({
            name: source.name,
            color: "#09131a",
            metalness: 0.12,
            roughness: 0.035,
            transparent: true,
            opacity: 0.34,
            depthWrite: false,
            ior: 1.54,
            reflectivity: 1,
            clearcoat: 1,
            clearcoatRoughness: 0.02,
            iridescence: 0.2,
            iridescenceIOR: 1.42,
            iridescenceThicknessRange: [190, 480],
            envMapIntensity: 2.25,
            side: FrontSide,
          });
        } else if (source.name === "Sensor interference surface") {
          material = new MeshPhysicalMaterial({
            name: source.name,
            color: "#141c24",
            metalness: 0.92,
            roughness: 0.14,
            clearcoat: 0.72,
            clearcoatRoughness: 0.06,
            iridescence: 0.85,
            iridescenceIOR: 1.82,
            iridescenceThicknessRange: [240, 560],
            envMapIntensity: 1.9,
          });
        } else {
          material = source.clone();
          material.envMapIntensity = 1.25;
          if (source.name === "Anodized graphite") {
            material.color.set("#171717");
            material.roughness = 0.26;
            material.metalness = 0.88;
          } else if (source.name === "Ceramic black") {
            material.color.set("#080808");
            material.roughness = 0.3;
            material.metalness = 0.52;
          } else if (source.name === "Titanium machined edges") {
            material.color.set("#aaa397");
            material.roughness = 0.18;
            material.metalness = 0.94;
            material.envMapIntensity = 1.6;
          }
        }
        materials.set(source.uuid, material);
      }
      object.material = materials.get(source.uuid)!;
    });
    return { scene: clone, materials };
  }, [scene]);

  useEffect(() => {
    onReady?.();
  }, [model, onReady]);

  useEffect(() => () => {
    model.materials.forEach(material => material.dispose());
  }, [model]);

  return (
    <group name="cameraModel" position={[0, -0.08, -0.6]} dispose={null}>
      <primitive object={model.scene} />
    </group>
  );
}
