import { useRef, type RefObject } from "react";
import { useScroll, useSpring, type MotionValue } from "motion/react";

type Offset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

/**
 * Scroll progress (0 → 1) of an element through the viewport, lightly smoothed.
 * Feed the returned MotionValue into `useTransform` for scale / parallax /
 * opacity — transforms only, so no layout or paint cost.
 */
export function useScrollProgress<T extends HTMLElement = HTMLElement>(
  offset: Offset = ["start end", "end start"],
): { ref: RefObject<T | null>; progress: MotionValue<number> } {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });
  return { ref, progress };
}
