"use client";

import React, { Component, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const HeroScene3D = dynamic(() => import("@/components/HeroScene3D"), {
  ssr: false,
  loading: () => <HeroStaticFallback />,
});

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function HeroStaticFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-label="Abstract geometric technology sphere illustration"
    >
      <svg
        viewBox="0 0 420 420"
        className="h-full max-h-[380px] w-full max-w-[380px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="210"
          cy="210"
          r="158"
          stroke="#DBEAFE"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="178"
          ry="72"
          transform="rotate(-22 210 210)"
          stroke="#93C5FD"
          strokeWidth="1.5"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="66"
          transform="rotate(28 210 210)"
          stroke="#2563EB"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <polygon
          points="210,95 308,152 308,268 210,325 112,268 112,152"
          fill="#DBEAFE"
          fillOpacity="0.45"
          stroke="#2563EB"
          strokeWidth="2"
        />
        <polygon
          points="210,126 278,166 278,254 210,294 142,254 142,166"
          stroke="#2563EB"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <line x1="210" y1="95" x2="210" y2="325" stroke="#60A5FA" strokeWidth="1.2" />
        <line x1="112" y1="152" x2="308" y2="268" stroke="#60A5FA" strokeWidth="1.2" />
        <line x1="308" y1="152" x2="112" y2="268" stroke="#60A5FA" strokeWidth="1.2" />

        {/* Network Nodes */}
        {[
          [210, 95],
          [308, 152],
          [308, 268],
          [210, 325],
          [112, 268],
          [112, 152],
          [210, 210],
          [82, 118],
          [338, 294],
          [328, 108],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i === 6 ? 8 : 5}
            fill={i % 2 === 0 ? "#2563EB" : "#60A5FA"}
          />
        ))}
      </svg>
    </div>
  );
}

function checkWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function subscribeToReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getCanRender3DSnapshot(): boolean {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return !reducedMotion && checkWebGLAvailable();
}

function getServer3DSnapshot(): boolean {
  return false;
}

export function HeroVisual() {
  const canRender3D = useSyncExternalStore(
    subscribeToReducedMotion,
    getCanRender3DSnapshot,
    getServer3DSnapshot
  );

  return (
    <div className="relative h-[340px] w-full sm:h-[400px] lg:h-[440px]">
      {/* Subtle architectural backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[#DBEAFE]/50 blur-3xl"
      />
      <div className="relative h-full w-full">
        {canRender3D ? (
          <WebGLErrorBoundary fallback={<HeroStaticFallback />}>
            <HeroScene3D />
          </WebGLErrorBoundary>
        ) : (
          <HeroStaticFallback />
        )}
      </div>
    </div>
  );
}
