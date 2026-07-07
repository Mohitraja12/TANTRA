"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { chapters } from "@/data/chapters";
import { useJourneyStore } from "@/store/useJourneyStore";

const cosmosCh = chapters.find((c) => c.id === "cosmos")!;
const eyeCh = chapters.find((c) => c.id === "cosmic-eye")!;

const smoothstep = (x: number, min: number, max: number) => {
  const t = Math.min(Math.max((x - min) / (max - min), 0), 1);
  return t * t * (3 - 2 * t);
};

// Placeholder for Chapter 2: a single watching eye that opens as the
// cosmos gives way to consciousness looking back at itself. The eyelid
// is simulated by scaling sclera/iris/pupil on Y from a closed slit to
// a full circle. Swap for a modeled eye once real art exists, but keep
// the same open timing (tied to the "cosmic-eye" chapter range) and
// the fade-in/out window against its neighboring chapters.
export default function CosmicEye() {
  const groupRef = useRef<THREE.Group>(null);
  const scleraMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const irisMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const pupilMatRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(() => {
    const progress = useJourneyStore.getState().progress;

    const openAmount = Math.max(
      smoothstep(progress, eyeCh.scrollStart, eyeCh.scrollEnd),
      0.02
    );
    // Fully closed well before the camera rushes past it into Threshold
    // and beyond — the camera keeps moving toward later waypoints even
    // while this chapter's own fade-out is still playing out, so the
    // window has to close faster than the chapter's own scroll range.
    const visibility =
      smoothstep(progress, cosmosCh.scrollEnd - 0.04, eyeCh.scrollStart) *
      (1 - smoothstep(progress, eyeCh.scrollEnd, eyeCh.scrollEnd + 0.04));

    if (groupRef.current) {
      groupRef.current.scale.set(1, openAmount, 1);
    }
    [scleraMatRef, irisMatRef, pupilMatRef].forEach((ref) => {
      if (ref.current) ref.current.opacity = visibility;
    });
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[0.4, 48, 48]} />
        <meshBasicMaterial
          ref={scleraMatRef}
          color="#ede6d3"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0, 0.36]}>
        <circleGeometry args={[0.19, 48]} />
        <meshBasicMaterial
          ref={irisMatRef}
          color={eyeCh.accentColor}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0, 0.38]}>
        <circleGeometry args={[0.075, 32]} />
        <meshBasicMaterial
          ref={pupilMatRef}
          color="#050208"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
