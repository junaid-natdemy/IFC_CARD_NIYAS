"use client";

import { motion } from "motion/react";

interface ServicesHeaderProps {
  sectionIndex: string;
  sectionLabel: string;
  headingLineOne: string;
  headingEmphasis: string;
  introduction: string;
}

export function ServicesHeader({
  sectionIndex,
  sectionLabel,
  headingLineOne,
  headingEmphasis,
  introduction,
}: ServicesHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4 sm:space-y-5"
    >
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-6 bg-accent/75" />
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
          {sectionIndex} — {sectionLabel}
        </p>
      </div>

      <h2 className="font-serif text-[2rem] font-normal leading-[1.08] tracking-[-0.02em] text-foreground min-[375px]:text-[2.15rem] sm:text-[2.6rem] lg:text-[2.95rem] xl:text-[3.2rem]">
        <span className="block">{headingLineOne}</span>
        <span className="block italic text-accent">{headingEmphasis}</span>
      </h2>

      <p className="max-w-[36ch] text-[14px] leading-[1.7] text-secondary sm:text-[15px]">
        {introduction}
      </p>
    </motion.div>
  );
}
