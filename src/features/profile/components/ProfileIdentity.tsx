"use client";

import { motion } from "motion/react";

interface ProfileIdentityProps {
  eyebrow?: string;
  firstName: string;
  lastName: string;
  jobTitle: string;
  secondaryRole?: string;
  company?: string;
  bio?: string;
}

export function ProfileIdentity({
  eyebrow = "Digital Business Card",
  firstName,
  lastName,
  jobTitle,
  secondaryRole,
  company,
  bio,
}: ProfileIdentityProps) {
  const subRole = secondaryRole ?? company;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4 lg:space-y-5"
    >
      {/* Restrained Identity Label */}
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-6 bg-accent/75" />
        <p className="text-xs font-medium tracking-[0.14em] text-accent/95">
          {eyebrow}
        </p>
      </div>

      {/* Editorial Serif Name — Parallel Single-Line Lockup */}
      <h1 className="font-serif text-[2.25rem] font-normal leading-[1.02] tracking-[-0.025em] text-foreground min-[375px]:text-[2.55rem] sm:text-5xl lg:text-[4.25rem] xl:text-[4.85rem]">
        {firstName} {lastName}
      </h1>

      {/* Authoritative Designation & Secondary Role Lockup */}
      <div className="border-l-2 border-accent pl-3.5 sm:pl-4">
        <p className="text-[18px] font-semibold leading-tight tracking-[0.015em] text-foreground sm:text-[20px] lg:text-[22px]">
          {jobTitle}
        </p>
        {subRole ? (
          <p className="mt-1 text-[11.5px] font-medium uppercase tracking-[0.22em] text-accent sm:text-xs">
            {subRole}
          </p>
        ) : null}
      </div>

      {/* Concise Professional Statement */}
      {bio ? (
        <p className="max-w-[46ch] pt-1 text-[13.5px] leading-[1.68] text-secondary sm:text-[15px] sm:leading-[1.72]">
          {bio}
        </p>
      ) : null}
    </motion.div>
  );
}
