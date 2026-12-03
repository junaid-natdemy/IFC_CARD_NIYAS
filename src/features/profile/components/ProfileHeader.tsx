"use client";

import { Menu, Nfc, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { NavItem } from "@/data/profile";
import { cn } from "@/lib/cn";

interface ProfileHeaderProps {
  initials: string;
  navItems: readonly NavItem[];
  activeId?: string;
}

export function ProfileHeader({
  initials,
  navItems,
  activeId = "profile",
}: ProfileHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="relative z-30 w-full">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
        {/* Monogram & Discreet Identity Mark */}
        <div className="flex items-center gap-3.5">
          <a
            href="#profile"
            onClick={(e) => handleNavClick(e, "#profile")}
            className="inline-flex min-h-11 items-center font-serif text-[22px] font-medium tracking-[0.06em] text-accent transition-opacity hover:opacity-85 sm:text-2xl"
            aria-label="Back to profile top"
          >
            {initials}
          </a>
          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-soft-white/15 sm:inline-block"
          />
          <span className="hidden text-xs tracking-[0.06em] text-secondary/75 sm:inline-block">
            Executive Identity
          </span>
        </div>

        {/* Desktop Navigation — Understated Editorial Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {navItems.map((item) => {
            const isActive = item.id === activeId;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "relative py-2 text-[13px] font-normal tracking-[0.04em] transition-colors duration-200",
                  isActive
                    ? "text-foreground"
                    : "text-secondary/70 hover:text-foreground"
                )}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px bg-accent"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Minimal Unboxed NFC Marker + Mobile Menu */}
        <div className="flex items-center gap-2">
          <div
            className="inline-flex min-h-11 items-center gap-2 text-xs font-normal tracking-[0.12em] text-accent/90"
            title="NFC Enabled Digital Card"
          >
            <Nfc className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>NFC</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center text-foreground/85 transition-colors hover:text-accent md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-profile-nav"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            id="mobile-profile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full z-40 border-y border-soft-white/10 bg-background/96 px-6 py-4 backdrop-blur-md md:hidden"
          >
            <ul className="divide-y divide-soft-white/8">
              {navItems.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={cn(
                        "flex min-h-11 items-center justify-between text-sm tracking-[0.04em] transition-colors",
                        isActive
                          ? "text-accent"
                          : "text-secondary hover:text-foreground"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="h-px w-6 bg-accent"
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
