"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useJourneyStore } from "@/store/useJourneyStore";

// Placeholder for Chapter 0–1: a pulsing seed-point that "bursts" into a
// particle galaxy as scroll progress increases. Swap this out for the
// final shader-based cosmos once art direction is locked, but keep the
// same progress-driven pulse/burst behavior — it's the visual seed that
// every later chapter (cosmic eye, crown lotus, kundalini burst) rhymes
// with, per the narrative treatment.
export default function Bindu() {
  const pointRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particleCount = 4000;
  const positions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 3 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    const progress = useJourneyStore.getState().progress;
    const t = clock.getElapsedTime();

    if (pointRef.current) {
      // Pulses faster/brighter as we approach the "burst" into Chapter 1
      const pulseSpeed = 2 + progress * 10;
      const scale = 0.3 + Math.sin(t * pulseSpeed) * 0.05 + progress * 0.4;
      pointRef.current.scale.setScalar(Math.max(scale, 0.05));
      const mat = pointRef.current.material as THREE.MeshBasicMaterial;
      const opacity = Math.max(1 - progress * 3, 0);
      mat.opacity = opacity;
      pointRef.current.visible = opacity > 0.001;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.02;
      const mat = particlesRef.current.material as THREE.PointsMaterial;
      // Particles fade in as the bindu fades out (Ch.0 -> Ch.1 handoff)
      mat.opacity = Math.min(Math.max(progress * 3, 0), 0.9);
    }
  });

  return (
    <>
      <mesh ref={pointRef}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#f5d98a" transparent opacity={1} />
      </mesh>
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={particleCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#8a6ef5"
          transparent
          opacity={0}
          sizeAttenuation
        />
      </points>
    </>
  );
}
