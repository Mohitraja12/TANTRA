"use client";

import dynamic from "next/dynamic";

// ssr:false must live inside a Client Component under the App Router —
// it's not allowed directly in a Server Component like page.tsx.
const Experience = dynamic(() => import("./Experience"), { ssr: false });

export default function ExperienceLoader() {
  return <Experience />;
}
