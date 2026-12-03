"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
  order: number;
  className?: string;
  style?: React.CSSProperties;
}

export function ServiceCard({
  service,
  order,
  className,
  style,
}: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: order * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={style}
      className={cn(
        "group relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-[6px] border border-accent/25 bg-[#0A0B0E] p-5 shadow-[0_-14px_34px_rgba(0,0,0,0.75),0_18px_40px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-accent/55 sm:min-h-[205px] sm:p-6 sm:shadow-[0_18px_40px_rgba(0,0,0,0.45)] lg:min-h-[220px]",
        className
      )}
    >
      {/* Photographic Dark Visual integrated on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src={service.imageSrc}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 340px"
          className="object-cover object-right opacity-80 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Editorial left-to-right dark scrim ensuring crisp text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #0A0B0E 0%, rgba(10,11,14,0.92) 38%, rgba(10,11,14,0.42) 72%, rgba(10,11,14,0.22) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,11,14,0.35) 0%, transparent 35%, rgba(10,11,14,0.55) 100%)",
          }}
        />
      </div>

      {/* Card Header: Editorial Number & Serif Title */}
      <div className="relative z-10 max-w-[76%] space-y-2 sm:max-w-[74%]">
        <span className="block font-serif text-xs tracking-[0.14em] text-accent">
          {service.index}
        </span>

        <h3 className="font-serif text-[1.28rem] font-normal leading-[1.18] tracking-[-0.015em] text-foreground sm:text-[1.35rem] lg:text-[1.4rem]">
          {service.title}
        </h3>
      </div>

      {/* Card Footer: Concise Description & Directional Arrow */}
      <div className="relative z-10 mt-6 flex items-end justify-between gap-4">
        <p className="max-w-[28ch] text-xs leading-[1.6] text-secondary/95 sm:text-[13px]">
          {service.description}
        </p>

        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-accent/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </div>
    </motion.article>
  );
}
