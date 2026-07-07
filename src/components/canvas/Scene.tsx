"use client";

import { Suspense } from "react";
import CameraRig from "./CameraRig";
import Bindu from "./Bindu";
import CosmicEye from "./CosmicEye";

export default function Scene() {
  return (
    <Suspense fallback={null}>
      <color attach="background" args={["#050208"]} />
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 5]} intensity={2} color="#f5d98a" />
      <CameraRig />
      <Bindu />
      <CosmicEye />
    </Suspense>
  );
}
