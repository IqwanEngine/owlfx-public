import { type ElementType, type ReactNode, type PointerEvent } from "react";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  /** Render as a different element, e.g. react-router's Link or "a". */
  as?: ElementType;
  /** `raised` is one step brighter than the default surface. */
  raised?: boolean;
  [prop: string]: unknown;
}

/**
 * Borderless bento surface with a cursor-reactive spotlight. The spotlight
 * position is two CSS variables, so pointer movement never re-renders React.
 * On touch devices it simply reacts to :active / focus.
 */
export function BentoCard({
  children,
  className = "",
  as,
  raised = false,
  ...rest
}: BentoCardProps) {
  const Tag: ElementType = as ?? "div";

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Tag
      onPointerMove={onPointerMove}
      className={`spotlight ${raised ? "surface-raised" : "surface"} group relative overflow-hidden outline-none
        transition-[transform,background-color] duration-300 ease-out
        hover:bg-white/[0.05] active:scale-[0.99]
        focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950
        motion-reduce:transition-none motion-reduce:active:scale-100 ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
