import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

interface LoopVideoProps {
  /** e.g. "/videos/owlalgo-loop.mp4" — optional, may not exist yet. */
  src: string;
  /** Optional poster image shown until the video is ready. */
  poster?: string;
  /** Visual fallback, rendered whenever the video is unavailable or disabled. */
  children: ReactNode;
  className?: string;
  /** Sizing/position classes. Must establish a definite box (e.g. "relative h-64" or "absolute inset-0"). */
  /** Accessible description of the visual. */
  label?: string;
}

// Results are cached so several slots probing the same file make one request.
const probeCache = new Map<string, Promise<boolean>>();

/** True only if the file exists AND is actually a video (SPA hosts return index.html for missing paths). */
function probeVideo(src: string): Promise<boolean> {
  let hit = probeCache.get(src);
  if (!hit) {
    hit = fetch(src, { method: "HEAD" })
      .then((r) => r.ok && (r.headers.get("content-type") ?? "").startsWith("video/"))
      .catch(() => false);
    probeCache.set(src, hit);
  }
  return hit;
}

/**
 * Silent, muted, looping showcase video with a graceful fallback.
 *
 * The <video> element is only mounted when the file exists, is on screen, the
 * user has not asked for reduced motion / data saving. Otherwise — or if
 * playback fails — the `children` fallback is shown, so there is never a
 * broken video icon.
 */
export function LoopVideo({
  src,
  poster,
  children,
  className = "",
  label,
}: LoopVideoProps) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [available, setAvailable] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const saveData =
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData === true;
  const disabled = reduce || saveData || failed;

  // Only start probing once the slot approaches the viewport.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || disabled) return;
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [disabled]);

  useEffect(() => {
    if (!inView || disabled) return;
    let cancelled = false;
    probeVideo(src).then((ok) => {
      if (!cancelled) setAvailable(ok);
    });
    return () => {
      cancelled = true;
    };
  }, [inView, disabled, src]);

  const showVideo = available && !disabled;

  return (
    <div
      ref={wrapRef}
      className={`overflow-hidden ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Fallback stays underneath and is covered once the video is ready. */}
      <div
        className={`h-full w-full transition-opacity duration-700 ${
          showVideo && ready ? "opacity-0" : "opacity-100"
        }`}
      >
        {children}
      </div>

      {showVideo && inView && (
        <video
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          tabIndex={-1}
          disablePictureInPicture
          onCanPlay={() => setReady(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
