import { useEffect, useRef, type ReactNode } from "react";

export type Tone = "gold" | "cyan" | "silver" | "obsidian";

interface SectionProps {
  children: ReactNode;
  id?: string;
  /** Ambient colour temperature while this section is centred in the viewport. */
  tone?: Tone;
  className?: string;
  /** Set to false for sections that supply their own vertical padding. */
  padded?: boolean;
  "aria-labelledby"?: string;
}

/**
 * Page section with generous editorial spacing. While it crosses the middle of
 * the viewport it writes `data-tone` on <html>; index.css interpolates the
 * ambient colours, giving Daylight-style tonal shifts between sections.
 */
export function Section({
  children,
  id,
  tone = "gold",
  className = "",
  padded = true,
  "aria-labelledby": labelledBy,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    // Thin band across the vertical centre of the viewport.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) root.dataset.tone = tone;
      },
      { rootMargin: "-50% 0px -49% 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [tone]);

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={`relative ${padded ? "py-24 sm:py-32" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
