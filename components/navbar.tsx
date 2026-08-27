"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/lib/site-data";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <header className="content-shell relative z-30">
      <div className="flex h-[5.25rem] items-center justify-between gap-6">
        <a href="#top" className="inline-flex items-center gap-2.5 text-[1.45rem] font-semibold tracking-[-0.05em]">
          <BrandMark />
          <span>Louenes</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-[0.92rem] font-medium hover:text-[color:var(--accent-strong)]">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href="#signin" className="text-[0.92rem] font-medium">Sign in</a>
          <a href="#book-call" className="control relative inline-flex min-h-11 items-center border border-[color:var(--line-strong)] px-5 text-[0.92rem] font-semibold">
            <span>Book a call</span>
            <span className="absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#ef164d] text-[0.62rem] text-white">1</span>
          </a>
        </div>

        <button
          type="button"
          className="control inline-flex h-11 w-11 items-center justify-center border border-[color:var(--line-strong)] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            className="absolute inset-x-6 top-[4.8rem] rounded-[var(--radius-card)] border border-[color:var(--line)] bg-[color:var(--hero)] p-4 shadow-[0_20px_40px_rgba(36,31,52,0.12)] md:hidden"
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="block px-3 py-3 text-[0.98rem] font-medium" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="#book-call" className="control mt-3 flex min-h-12 items-center justify-center bg-[color:var(--surface-dark)] px-5 font-semibold text-white" onClick={() => setOpen(false)}>
              Book a call
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function BrandMark() {
  return <span className="brand-gem h-5 w-5 shrink-0" />;
}
