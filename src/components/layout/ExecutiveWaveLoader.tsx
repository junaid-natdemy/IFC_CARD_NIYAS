"use client";

import { Nfc } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useMemo, useState } from "react";

interface LoaderThread {
  id: number;
  d: string;
  opacity: number;
  strokeWidth: number;
  delay: number;
}

const LOADER_THREADS = 18;

function buildLoaderWavePaths(): LoaderThread[] {
  const paths: LoaderThread[] = [];

  for (let i = 0; i < LOADER_THREADS; i += 1) {
    const t = i / (LOADER_THREADS - 1);
    const wave = Math.sin(t * Math.PI);

    const startY = 230 + (t - 0.5) * 140;
    const cp1Y = 120 + (t - 0.5) * 180 + wave * 28;
    const cp2Y = 340 + (t - 0.5) * 180 - wave * 28;
    const endY = 210 + (t - 0.5) * 120;

    const d = `M -60 ${startY.toFixed(1)} C 310 ${cp1Y.toFixed(1)}, 690 ${cp2Y.toFixed(1)}, 1060 ${endY.toFixed(1)}`;

    paths.push({
      id: i,
      d,
      opacity: 0.12 + wave * 0.34,
      strokeWidth: 0.65 + wave * 0.45,
      delay: t * 0.25,
    });
  }

  return paths;
}

interface ExecutiveWaveLoaderProps {
  initials: string;
  fullName: string;
}

export function ExecutiveWaveLoader({
  initials,
  fullName,
}: ExecutiveWaveLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const rawId = useId();
  const safeId = rawId.replace(/:/g, "");
  const gradId = `loader-wave-grad-${safeId}`;
  const paths = useMemo(() => buildLoaderWavePaths(), []);

  useEffect(() => {
    const duration = prefersReducedMotion ? 150 : 1450;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Obsidian Executive Digital Card"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#08090B]"
        >
          {/* Animated Flowing Champagne-Gold Wave */}
          <svg
            viewBox="0 0 1000 440"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full opacity-80"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#C6A76A" stopOpacity="0" />
                <stop offset="28%" stopColor="#C6A76A" stopOpacity="0.85" />
                <stop offset="72%" stopColor="#C6A76A" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#C6A76A" stopOpacity="0" />
              </linearGradient>
            </defs>

            {paths.map((thread) => (
              <motion.path
                key={thread.id}
                d={thread.d}
                stroke={`url(#${gradId})`}
                strokeWidth={thread.strokeWidth}
                strokeOpacity={thread.opacity}
                strokeLinecap="round"
                initial={
                  prefersReducedMotion
                    ? { pathLength: 1, opacity: thread.opacity }
                    : { pathLength: 0, opacity: 0 }
                }
                animate={{ pathLength: 1, opacity: thread.opacity }}
                transition={{
                  pathLength: {
                    duration: 1.05,
                    delay: thread.delay,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: {
                    duration: 0.5,
                    delay: thread.delay,
                  },
                }}
              />
            ))}
          </svg>

          {/* Subtle Obsidian Radial Vignette Centering Focus on the Monogram */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(8,9,11,0.88) 0%, rgba(8,9,11,0.45) 45%, rgba(8,9,11,0.94) 100%)",
            }}
          />

          {/* Center Executive Monogram & Signature */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 8, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center px-6 text-center"
          >
            <span className="font-serif text-4xl font-medium tracking-[0.1em] text-accent sm:text-5xl">
              {initials}
            </span>

            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 h-px w-14 origin-center bg-accent/70"
            />

            <p className="mt-4 font-serif text-lg tracking-[0.02em] text-foreground/95 sm:text-xl">
              {fullName}
            </p>

            <div className="mt-2 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] text-secondary/80">
              <Nfc className="h-3 w-3 text-accent" aria-hidden="true" />
              <span>NFC Digital Card</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
