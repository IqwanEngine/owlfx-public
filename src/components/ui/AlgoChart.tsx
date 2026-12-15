import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

/** Illustrative series — a visual, not live market data. */
export const ALGO_SERIES = [
  38, 44, 41, 49, 46, 55, 51, 58, 54, 63, 60, 66, 62, 71, 68, 76, 73, 82,
];

const W = 600;
const H = 200;

function build(series: number[]) {
  const min = Math.min(...series) - 6;
  const max = Math.max(...series) + 6;
  const step = W / (series.length - 1);
  const pts = series.map((v, i) => ({
    x: i * step,
    y: H - ((v - min) / (max - min)) * H,
  }));
  const line = `M${pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" L")}`;
  return { line, area: `${line} L${W},${H} L0,${H} Z`, last: pts[pts.length - 1] };
}

const PATHS = build(ALGO_SERIES);

/**
 * Self-drawing equity-style line. Doubles as the crisp fallback visual for
 * <LoopVideo> slots until the real video files are uploaded.
 */
export function AlgoChart({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const gradientId = useId();

  return (
    <div className={`relative h-full w-full ${className}`} aria-hidden="true">
      <div className="absolute inset-0 flex flex-col justify-between">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-px w-full bg-white/[0.04]" />
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F2B544" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F2B544" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={PATHS.area}
          fill={`url(#${gradientId})`}
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
        />
        <motion.path
          d={PATHS.line}
          fill="none"
          stroke="#F2B544"
          strokeWidth={1.75}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
