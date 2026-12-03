"use client";

import { Code2, Layers, Zap } from "lucide-react";
import { motion } from "motion/react";
import type { ExpertiseHighlight, ExpertiseIconKey } from "@/types";

interface AboutExpertiseProps {
  items: readonly ExpertiseHighlight[];
}

const EXPERTISE_ICONS: Record<
  ExpertiseIconKey,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  development: Code2,
  backend: Layers,
  product: Zap,
};

export function AboutExpertise({ items }: AboutExpertiseProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="border-y border-soft-white/10 py-5 md:py-6"
    >
      <div className="grid grid-cols-3 divide-x divide-soft-white/10">
        {items.map((item) => {
          const Icon = EXPERTISE_ICONS[item.icon];
          return (
            <div
              key={item.id}
              className="group space-y-2 px-2.5 first:pl-0 last:pr-0 sm:px-5 md:space-y-2.5 md:px-7 md:py-0.5 lg:px-9"
            >
              <div className="flex items-center gap-2 md:gap-2.5">
                <Icon
                  className="h-3.5 w-3.5 shrink-0 text-accent/90 transition-colors duration-200 group-hover:text-accent sm:h-4 sm:w-4"
                  aria-hidden={true}
                />
                <span className="font-serif text-[10px] tracking-[0.12em] text-muted sm:text-[11px] sm:tracking-[0.14em]">
                  {item.index}
                </span>
              </div>

              <div className="space-y-0.5">
                <p className="text-[12px] font-medium tracking-[0.01em] text-foreground transition-colors duration-200 group-hover:text-accent min-[375px]:text-[13px] sm:text-sm">
                  {item.title}
                </p>
                <p className="text-[10.5px] leading-snug font-normal text-secondary/85 min-[375px]:text-xs sm:text-[13px]">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
