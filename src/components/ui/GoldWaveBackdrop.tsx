"use client";

import { useId, useMemo } from "react";
import { cn } from "@/lib/cn";

const THREAD_COUNT = 26;

interface WaveThread {
  id: number;
  d: string;
  opacity: number;
  strokeWidth: number;
}

interface GoldWaveBackdropProps {
  placement?: "bottom-left" | "bottom-right" | "top-right";
  className?: string;
}

/**
 * Generates an organic architectural family of fine champagne-gold Bézier threads
 * flowing diagonally from the section edge toward the bottom center.
 */
function buildWaveThreads(): WaveThread[] {
  const threads: WaveThread[] = [];

  for (let i = 0; i < THREAD_COUNT; i += 1) {
    const t = i / (THREAD_COUNT - 1);
    const wave = Math.sin(t * Math.PI);

    const startX = -50 + t * 18;
    const startY = 82 + t * 195;

    const cp1X = 145 + t * 55 + wave * 28;
    const cp1Y = 92 + t * 135 - wave * 22;

    const cp2X = 330 + t * 115 - wave * 18;
    const cp2Y = 285 + t * 130 + wave * 16;

    const endX = 590 + t * 250;
    const endY = 435 + t * 25;

    const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1X.toFixed(1)} ${cp1Y.toFixed(1)}, ${cp2X.toFixed(1)} ${cp2Y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;

    const opacity = 0.14 + wave * 0.28;
    const strokeWidth = 0.65 + wave * 0.4;

    threads.push({ id: i, d, opacity, strokeWidth });
  }

  return threads;
}

export function GoldWaveBackdrop({
  placement = "bottom-left",
  className,
}: GoldWaveBackdropProps) {
  const rawId = useId();
  const safeId = rawId.replace(/:/g, "");
  const strokeId = `gold-wave-stroke-${safeId}`;
  const maskGradId = `gold-wave-mask-grad-${safeId}`;
  const maskId = `gold-wave-mask-${safeId}`;

  const threads = useMemo(() => buildWaveThreads(), []);

  const placementClasses =
    placement === "bottom-right"
      ? "bottom-0 right-0 -scale-x-100"
      : placement === "top-right"
        ? "top-0 right-0 rotate-180"
        : "bottom-0 left-0";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-0 w-[340px] select-none opacity-45 sm:w-[500px] sm:opacity-60 lg:w-[740px] lg:opacity-80 xl:w-[840px]",
        placementClasses,
        className
      )}
    >
      <svg
        viewBox="0 0 860 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        preserveAspectRatio="xMinYMax meet"
      >
        <defs>
          <linearGradient id={strokeId} x1="0%" y1="20%" x2="92%" y2="95%">
            <stop offset="0%" stopColor="#C6A76A" stopOpacity="0.1" />
            <stop offset="35%" stopColor="#C6A76A" stopOpacity="0.85" />
            <stop offset="72%" stopColor="#C6A76A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C6A76A" stopOpacity="0" />
          </linearGradient>

          <radialGradient id={maskGradId} cx="32%" cy="75%" r="65%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="72%" stopColor="white" stopOpacity="0.65" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <mask id={maskId}>
            <rect
              x="0"
              y="0"
              width="860"
              height="440"
              fill={`url(#${maskGradId})`}
            />
          </mask>
        </defs>

        <g mask={`url(#${maskId})`}>
          {threads.map((thread) => (
            <path
              key={thread.id}
              d={thread.d}
              stroke={`url(#${strokeId})`}
              strokeWidth={thread.strokeWidth}
              strokeOpacity={thread.opacity}
              strokeLinecap="round"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
