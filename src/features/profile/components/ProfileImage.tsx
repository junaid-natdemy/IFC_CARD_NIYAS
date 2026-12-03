"use client";

import { motion } from "motion/react";
import Image from "next/image";

interface ProfileImageProps {
  src: string;
  alt: string;
  variant?: "desktop" | "mobile";
}

export function ProfileImage({
  src,
  alt,
  variant = "desktop",
}: ProfileImageProps) {
  if (variant === "mobile") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto h-[36svh] min-h-[245px] max-h-[340px] w-full max-w-[330px] sm:h-[40svh] sm:max-h-[380px] sm:max-w-[370px]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 1024px) 370px, 1px"
          className="object-contain object-bottom brightness-[0.96] contrast-[1.04] saturate-[0.96] drop-shadow-[0_24px_48px_rgba(0,0,0,0.92)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/75 to-transparent"
        />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none relative h-[80dvh] max-h-[820px] min-h-[560px] w-[500px] xl:w-[580px]"
    >
      {/* Subtle architectural shadow grounding silhouette into stone environment */}
      <div
        aria-hidden="true"
        className="absolute inset-x-10 bottom-8 top-16 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.58)_0%,transparent_72%)]"
      />
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(min-width: 1280px) 580px, 500px"
        className="object-contain object-bottom brightness-[0.96] contrast-[1.04] saturate-[0.96] drop-shadow-[0_30px_60px_rgba(0,0,0,0.92)]"
      />
      {/* Natural lower-edge dissolve into dark honed stone floor */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/65 to-transparent"
      />
    </motion.div>
  );
}
