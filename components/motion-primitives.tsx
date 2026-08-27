"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

type LoopingRailProps = {
  children: ReactNode;
  className?: string;
  direction?: "left" | "right";
  duration?: number;
  label?: string;
};

export function LoopingRail({
  children,
  className,
  direction = "left",
  duration = 40,
  label,
}: LoopingRailProps) {
  const target = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(target, { margin: "180px 0px 180px 0px" });
  const start = direction === "left" ? "0%" : "-50%";
  const end = direction === "left" ? "-50%" : "0%";
  const shouldMove = isInView && !prefersReducedMotion;

  return (
    <div ref={target} className="looping-rail" aria-label={label}>
      <motion.div
        className="looping-rail-track"
        initial={{ x: start }}
        animate={{ x: shouldMove ? [start, end] : start }}
        transition={shouldMove ? { duration, ease: "linear", repeat: Infinity } : { duration: 0 }}
      >
        {[0, 1].map((group) => (
          <div
            key={group}
            className={`looping-rail-group ${className ?? ""}`}
            aria-hidden={group === 1}
          >
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

type ServiceMarqueeProps = {
  items: readonly string[];
};

export function ServiceMarquee({ items }: ServiceMarqueeProps) {
  return (
    <div className="service-marquee" aria-label="Design services">
      <div className="service-marquee-track">
        {[0, 1].map((group) => (
          <div key={group} className="service-marquee-group" aria-hidden={group === 1}>
            {items.map((item) => (
              <span key={`${group}-${item}`}>{item}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
