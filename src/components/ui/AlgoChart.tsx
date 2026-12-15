import { useEffect, useRef } from "react";

/**
 * Decorative, minimalist live-candlestick ticker.
 * Purely visual: no controls, no HUD. Candles drift right → left, the newest
 * candle "breathes" (green/red by its live close vs open) and then locks in
 * while the next one spawns. Also serves as the fallback for <LoopVideo>.
 */

const UP = "#10B981";
const DOWN = "#F23645";
const SPEED_PX_PER_FRAME = 0.35; // at 60 fps
const PX_PER_SEC = SPEED_PX_PER_FRAME * 60;

interface Candle {
  o: number;
  h: number;
  l: number;
  c: number;
  v: number;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Endless, organic series: trends, pullbacks and consolidations (no jitter). */
function makeGenerator(seed: number) {
  const rnd = mulberry32(seed);
  let price = 100;
  let left = 0;
  let drift = 0;
  let lastMode: "up" | "pull" | "range" | "down" = "range";
  const pick = () => {
    const r = rnd();
    let mode: typeof lastMode;
    if (price > 128) mode = "down";
    else if (price < 82) mode = "up";
    else if (lastMode === "up") mode = r < 0.7 ? "pull" : "range";
    else if (lastMode === "pull" || lastMode === "range" || lastMode === "down")
      mode = r < 0.72 ? "up" : r < 0.88 ? "range" : "pull";
    else mode = "up";
    lastMode = mode;
    if (mode === "up") {
      drift = 0.34;
      left = 7 + Math.floor(rnd() * 7);
    } else if (mode === "pull") {
      drift = -0.3;
      left = 3 + Math.floor(rnd() * 4);
    } else if (mode === "down") {
      drift = -0.36;
      left = 8 + Math.floor(rnd() * 6);
    } else {
      drift = 0;
      left = 5 + Math.floor(rnd() * 5);
    }
  };
  return (): Candle => {
    if (left <= 0) pick();
    left--;
    const o = price;
    const move = drift + (rnd() - 0.5) * 0.7;
    const c = o + move;
    const h = Math.max(o, c) + rnd() * 0.32;
    const l = Math.min(o, c) - rnd() * 0.32;
    price = c;
    return { o, h, l, c, v: 0.3 + Math.min(0.5, Math.abs(move) * 0.55) + rnd() * 0.2 };
  };
}

export function AlgoChart({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const gen = makeGenerator(20260);

    let W = 0;
    let H = 0;
    let N = 36;
    let step = 9;
    let cs: Candle[] = []; // locked candles, oldest → newest
    let active: Candle = gen();
    let scroll = 0; // 0 → step
    let scaleLo = 0;
    let scaleHi = 1;
    let scaleReady = false;
    let raf = 0;
    let last = 0;
    let running = false;
    let visible = false;

    const seed = () => {
      cs = [];
      for (let i = 0; i < N + 2; i++) cs.push(gen());
      active = gen();
      scroll = 0;
      scaleReady = false;
    };

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      canvas.width = Math.max(1, Math.floor(W * dpr));
      canvas.height = Math.max(1, Math.floor(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const prevN = N;
      N = Math.max(24, Math.min(46, Math.floor(W / 9.5)));
      step = W / N;
      if (N !== prevN || cs.length === 0) seed();
    };

    const draw = (time: number, animated: boolean) => {
      ctx.clearRect(0, 0, W, H);
      if (W < 20 || H < 20) return;

      // Soft ambient tint (gold core, emerald lower-left)
      const g = ctx.createRadialGradient(W * 0.55, H * 0.45, 0, W * 0.55, H * 0.45, Math.max(W, H) * 0.7);
      g.addColorStop(0, "rgba(245,158,11,0.09)");
      g.addColorStop(1, "rgba(245,158,11,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      const g2 = ctx.createRadialGradient(W * 0.15, H * 0.9, 0, W * 0.15, H * 0.9, Math.max(W, H) * 0.5);
      g2.addColorStop(0, "rgba(16,185,129,0.07)");
      g2.addColorStop(1, "rgba(16,185,129,0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, W, H);

      const volH = H * 0.14;
      const top = H * 0.1;
      const bottom = H - volH - H * 0.05;

      // Hairline grid
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        const y = Math.round(top + ((bottom - top) * i) / 5) + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Progress of the active (forming) candle
      const p = animated ? scroll / step : 1;
      const wob = animated ? Math.sin(time * 0.006) * 0.035 + Math.sin(time * 0.0023) * 0.02 : 0;
      const ease = p * p * (3 - 2 * p);
      const liveC = active.o + (active.c - active.o) * ease + (animated ? wob * (1 - p) : 0);
      const liveH = Math.max(active.o, liveC, active.o + (active.h - active.o) * ease);
      const liveL = Math.min(active.o, liveC, active.o + (active.l - active.o) * ease);
      const live: Candle = { o: active.o, c: liveC, h: liveH, l: liveL, v: active.v * (0.35 + 0.65 * ease) };

      // Candle x positions (continuous slide)
      const offset = animated ? scroll : step; // static frame: active fully in place
      const activeX = W - 16 + step * 0.5 - offset - (animated ? 0 : 0);
      const xOf = (i: number) => activeX - step * (i + 1); // i = 0 newest locked

      // Visible price range (eased)
      let lo = live.l;
      let hi = live.h;
      const visCount = Math.min(cs.length, N + 1);
      for (let i = 0; i < visCount; i++) {
        const cd = cs[cs.length - 1 - i];
        if (xOf(i) < -step) break;
        lo = Math.min(lo, cd.l);
        hi = Math.max(hi, cd.h);
      }
      const span = Math.max(hi - lo, 0.001);
      lo -= span * 0.1;
      hi += span * 0.1;
      if (!scaleReady) {
        scaleLo = lo;
        scaleHi = hi;
        scaleReady = true;
      } else {
        scaleLo += (lo - scaleLo) * 0.06;
        scaleHi += (hi - scaleHi) * 0.06;
      }
      const Y = (v: number) => top + ((scaleHi - v) / (scaleHi - scaleLo)) * (bottom - top);

      const cw = Math.max(2.5, Math.floor(step * 0.58 * 2) / 2);
      const drawCandle = (cd: Candle, x: number, alpha = 1) => {
        const up = cd.c >= cd.o;
        const col = up ? UP : DOWN;
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 1;
        const xs = Math.round(x) + 0.5;
        ctx.beginPath();
        ctx.moveTo(xs, Y(cd.h));
        ctx.lineTo(xs, Y(cd.l));
        ctx.stroke();
        const yo = Y(cd.o);
        const yc = Y(cd.c);
        ctx.fillRect(x - cw / 2, Math.min(yo, yc), cw, Math.max(1.5, Math.abs(yo - yc)));
        ctx.globalAlpha = 1;
      };

      // Micro volume ticks along the baseline
      const volBase = H - H * 0.03;
      const drawVol = (cd: Candle, x: number) => {
        ctx.globalAlpha = 0.14;
        ctx.fillStyle = cd.c >= cd.o ? UP : DOWN;
        const vh = cd.v * volH;
        ctx.fillRect(x - cw / 2, volBase - vh, cw, vh);
        ctx.globalAlpha = 1;
      };

      for (let i = 0; i < visCount; i++) {
        const x = xOf(i);
        if (x < -step) break;
        const cd = cs[cs.length - 1 - i];
        drawVol(cd, x);
        drawCandle(cd, x);
      }
      drawVol(live, activeX);
      drawCandle(live, activeX);

      // Live price line + pulsing tip
      const liveUp = live.c >= live.o;
      const col = liveUp ? UP : DOWN;
      const yLive = Y(live.c);
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.5;
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(activeX + cw / 2 + 2, Math.round(yLive) + 0.5);
      ctx.lineTo(W, Math.round(yLive) + 0.5);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      const pulse = animated ? (Math.sin(time * 0.005) + 1) / 2 : 0.5;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(activeX, yLive, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.45 * (1 - pulse);
      ctx.strokeStyle = col;
      ctx.beginPath();
      ctx.arc(activeX, yLive, 3 + pulse * 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    const loop = (ts: number) => {
      if (!running) return;
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 1 / 60;
      last = ts;
      scroll += PX_PER_SEC * dt;
      while (scroll >= step) {
        scroll -= step;
        cs.push(active);
        if (cs.length > N + 4) cs.shift();
        active = gen();
      }
      draw(ts, true);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduceMq.matches || document.hidden || !visible) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const staticFrame = () => draw(0, false);

    layout();
    if (reduceMq.matches) staticFrame();

    const ro = new ResizeObserver(() => {
      layout();
      if (!running) {
        if (reduceMq.matches) staticFrame();
        else draw(0, true);
      }
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.02 },
    );
    io.observe(wrap);

    const onVis = () => (document.hidden ? stop() : start());
    const onMq = () => {
      if (reduceMq.matches) {
        stop();
        staticFrame();
      } else start();
    };
    document.addEventListener("visibilitychange", onVis);
    reduceMq.addEventListener("change", onMq);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      reduceMq.removeEventListener("change", onMq);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`relative h-full w-full ${className}`}
      style={{
        maskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
