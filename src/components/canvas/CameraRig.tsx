"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { chapters } from "@/data/chapters";
import { useJourneyStore } from "@/store/useJourneyStore";

// Linear interpolation between two chapter waypoints based on where
// `progress` sits between their scrollStart/scrollEnd ranges.
function getInterpolatedVectors(progress: number) {
  const clamped = Math.min(Math.max(progress, 0), 0.999);
  const current =
    chapters.find((c) => clamped >= c.scrollStart && clamped < c.scrollEnd) ??
    chapters[0];
  const next = chapters[Math.min(current.index + 1, chapters.length - 1)];

  const localT =
    (clamped - current.scrollStart) /
    (current.scrollEnd - current.scrollStart || 1);

  const pos = new THREE.Vector3(...current.cameraPosition).lerp(
    new THREE.Vector3(...next.cameraPosition),
    localT
  );
  const target = new THREE.Vector3(...current.cameraTarget).lerp(
    new THREE.Vector3(...next.cameraTarget),
    localT
  );

  return { pos, target };
}

export default function CameraRig() {
  const groupRef = useRef<THREE.Group>(null);
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(({ camera }) => {
    const progress = useJourneyStore.getState().progress;
    const { pos, target } = getInterpolatedVectors(progress);

    // Smooth damping instead of hard snapping, so scroll feels cinematic
    // rather than mechanical.
    camera.position.lerp(pos, 0.06);
    lookTarget.current.lerp(target, 0.06);
    camera.lookAt(lookTarget.current);
  });

  return <group ref={groupRef} />;
}
