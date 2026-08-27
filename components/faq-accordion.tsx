"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: readonly FaqItem[];
  dark?: boolean;
};

export function FaqAccordion({ items, dark = false }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const ringOffset = dark
    ? "focus-visible:ring-offset-[color:var(--surface-dark)]"
    : "focus-visible:ring-offset-[color:var(--page)]";
  const divider = dark ? "divide-white/10 border-white/10" : "divide-black/10 border-black/10";
  const questionTone = dark ? "text-white" : "text-[color:var(--foreground)]";
  const answerTone = dark ? "text-white/68" : "text-black/68";
  const iconTone = dark ? "text-white/72" : "text-black/70";
  const activeTone = dark ? "text-[color:var(--soft)]" : "text-[color:var(--accent-strong)]";

  return (
    <div className={`divide-y border-t ${divider}`}>
      {items.map((item, index) => {
        const isOpen = index === openIndex;
        const contentId = `faq-content-${index}`;

        return (
          <div key={item.question}>
            <button
              type="button"
              className={`flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium tracking-[-0.03em] ${questionTone} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-strong)] focus-visible:ring-offset-4 ${ringOffset} sm:text-[1.45rem]`}
              aria-expanded={isOpen}
              aria-controls={contentId}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span className={isOpen ? activeTone : ""}>
                {item.question}
              </span>
              <span className={`shrink-0 ${iconTone}`}>
                <motion.span
                  className="block"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  {isOpen ? (
                    <Minus className="h-5 w-5" strokeWidth={1.75} />
                  ) : (
                    <Plus className="h-5 w-5" strokeWidth={1.75} />
                  )}
                </motion.span>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="content"
                  id={contentId}
                  initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className={`max-w-[44rem] pb-6 pr-10 text-base leading-8 ${answerTone} sm:text-lg`}>
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
