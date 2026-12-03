"use client";

import { motion } from "motion/react";

interface AboutQuoteProps {
  label: string;
  quote: string;
  signature: string;
}

export function AboutQuote({ label, quote, signature }: AboutQuoteProps) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative border-l border-accent/55 py-1.5 pl-5 sm:py-2 sm:pl-6 md:border-l-soft-white/10 md:py-3 md:pl-7 lg:pl-10"
    >
      <p className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-muted">
        {label}
      </p>

      <span
        aria-hidden="true"
        className="mt-3.5 block font-serif text-4xl leading-none text-accent/75 select-none"
      >
        “
      </span>

      <p className="-mt-1.5 max-w-[30ch] font-serif text-[1.25rem] italic leading-[1.45] tracking-[-0.01em] text-foreground/92 sm:text-[1.35rem] md:text-[1.3rem] lg:text-[1.45rem] xl:text-[1.55rem]">
        {quote}
      </p>

      <footer className="mt-4 flex items-center gap-3 pt-0.5">
        <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
        <cite className="not-italic text-xs tracking-[0.05em] text-secondary/75">
          {signature}
        </cite>
      </footer>
    </motion.blockquote>
  );
}
