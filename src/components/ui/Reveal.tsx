import type { ElementType, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds before the reveal starts (use for staggering siblings). */
  delay?: number;
  /** Vertical travel in px. */
  y?: number;
  /** Fraction of the element that must be visible. */
  amount?: number;
  as?: "div" | "section" | "li" | "p" | "span" | "h1" | "h2" | "h3";
}

/**
 * One shared scroll-reveal for the whole site (opacity + translate only, so it
 * stays on the compositor). Replaces the legacy `.reveal-on-scroll` hook.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  amount = 0.2,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as ElementType;

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
