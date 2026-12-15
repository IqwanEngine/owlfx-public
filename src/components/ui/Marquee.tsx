import { Children, type ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  direction?: "left" | "right";
  /** Seconds for one full loop. */
  duration?: number;
  /** Gap between items in px. */
  gap?: number;
  className?: string;
  /** Soft fade on both edges. */
  fade?: boolean;
  "aria-label"?: string;
}

/**
 * Seamless kinetic marquee. The content is rendered twice and the gap is
 * applied as per-item trailing space, so translate(-50%) loops with no jump.
 * Pauses on hover / press; under prefers-reduced-motion it becomes a
 * horizontally scrollable strip (the duplicate copy is hidden).
 */
export function Marquee({
  children,
  direction = "left",
  duration = 40,
  gap = 40,
  className = "",
  fade = true,
  "aria-label": ariaLabel,
}: MarqueeProps) {
  const items = Children.toArray(children);

  const copy = (hidden: boolean) => (
    <div
      className={`flex shrink-0 items-center ${hidden ? "motion-reduce:hidden" : ""}`}
      style={{ gap, paddingRight: gap }}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
    >
      {items}
    </div>
  );

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`marquee-container relative overflow-hidden motion-reduce:overflow-x-auto motion-reduce:no-scrollbar ${
        fade ? "marquee-fade-mask" : ""
      } ${className}`}
    >
      <div
        className={
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }
        style={{ animationDuration: `${duration}s` }}
      >
        {copy(false)}
        {copy(true)}
      </div>
    </div>
  );
}
