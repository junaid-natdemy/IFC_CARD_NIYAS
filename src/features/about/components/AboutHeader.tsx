"use client";

import { motion } from "motion/react";

interface AboutHeaderProps {
  sectionIndex: string;
  sectionLabel: string;
  headingLineOne: string;
  headingLineTwoPrefix: string;
  headingEmphasis: string;
}

export function AboutHeader({
  sectionIndex,
  sectionLabel,
  headingLineOne,
  headingLineTwoPrefix,
  headingEmphasis,
}: AboutHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-3.5 sm:space-y-4"
    >
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-6 bg-accent/75" />
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
          {sectionIndex} — {sectionLabel}
        </p>
      </div>

      <h2 className="font-serif text-[1.9rem] font-normal leading-[1.1] tracking-[-0.02em] text-foreground min-[375px]:text-[2.1rem] sm:text-[2.5rem] md:text-[2.45rem] lg:text-[2.95rem] xl:text-[3.25rem]">
        <span className="block">{headingLineOne}</span>
        <span className="block">
          {headingLineTwoPrefix}{" "}
          <span className="italic text-accent">{headingEmphasis}</span>
        </span>
      </h2>
    </motion.div>
  );
}
