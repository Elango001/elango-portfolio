"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Pause } from "lucide-react";

const VRMPlaceholder = () => (
  <div className="rounded-3xl bg-[#EAE3D5] dark:bg-[#141414] border border-neutral-300/80 dark:border-neutral-800 p-5 font-mono text-xs shadow-xs">
    <div className="flex items-center justify-between pb-3.5 border-b border-neutral-300 dark:border-neutral-800">
      <span className="text-[11px] text-neutral-800 dark:text-[#00FFC2] font-bold">
        / vrm-kinematics — Three.js Pose Solver
      </span>
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/5 dark:bg-[#00FFC2]/15 text-neutral-800 dark:text-[#00FFC2] text-[10px] font-bold uppercase tracking-wider">
          <Pause className="w-3 h-3" aria-hidden="true" />
          <span>Pause</span>
        </span>
        <span className="text-[10px] text-neutral-900 dark:text-[#00FFC2] font-bold bg-black/5 dark:bg-[#00FFC2]/15 px-2.5 py-0.5 rounded-full border border-neutral-300 dark:border-[#00FFC2]/30">
          25 FPS
        </span>
      </div>
    </div>
    <div className="my-3.5">
      <div
        style={{ width: "100%", height: "240px" }}
        className="w-full h-[240px] rounded-2xl bg-[#F6F1EA] dark:bg-[#0A0A0A] border border-neutral-300/80 dark:border-neutral-800/80 flex items-center justify-center text-neutral-600 dark:text-neutral-400"
      >
        3D WebGL Pose Solver
      </div>
    </div>
    <div className="rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-neutral-300/70 dark:border-neutral-800 divide-y divide-neutral-200/80 dark:divide-neutral-800/80 px-4 sm:px-5 shadow-xs">
      <div className="flex items-center justify-between py-2.5 sm:py-3">
        <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-bold">
          LANDMARKS
        </span>
        <span className="text-xs sm:text-sm font-mono font-bold text-neutral-900 dark:text-[#00FFC2]">
          33 MediaPipe Points
        </span>
      </div>
      <div className="flex items-center justify-between py-2.5 sm:py-3">
        <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-bold">
          IK SOLVER
        </span>
        <span className="text-xs sm:text-sm font-mono font-bold text-neutral-900 dark:text-[#00FFC2]">
          Kalidokit Rotations
        </span>
      </div>
      <div className="flex items-center justify-between py-2.5 sm:py-3">
        <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-bold">
          OUTPUT
        </span>
        <span className="text-xs sm:text-sm font-mono font-bold text-neutral-900 dark:text-[#00FFC2]">
          Video-to-JSON (25 FPS)
        </span>
      </div>
    </div>
  </div>
);

const ProjectVRMDemoDynamic = dynamic(
  () => import("./ProjectVRMDemo").then((mod) => mod.ProjectVRMDemo),
  {
    ssr: false,
    loading: () => <VRMPlaceholder />,
  }
);

export function ProjectVRMDemoLazy() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={triggerRef}>
      {shouldLoad ? <ProjectVRMDemoDynamic /> : <VRMPlaceholder />}
    </div>
  );
}
