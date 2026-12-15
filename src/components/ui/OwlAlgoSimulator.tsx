import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { sectionCopy } from "../../i18n/translations";
import {
  TF_LABEL,
  TIMEFRAMES,
  getScenario,
  hudAt,
  phaseIndex,
  rangeAt,
  type Timeframe,
} from "./owlAlgoData";

/* ------------------------------------------------------------------ */
/*  Palette — mirrors the OWLFX ◈ ALGO Pine Script styling              */
/* ------------------------------------------------------------------ */

const C = {
  bg: "#0B0F17",
  grid: "#1B2430",
  axisText: "#7d8a9c",
  bull: "#089981",
  bear: "#F23645",
  obBull: "#87CEFA",
  obBear: "#FFB6C1",
  hudBg: "rgba(13,17,23,0.9)",
  hudBorder: "rgba(30,136,229,0.6)",
  hudLabel: "#8b98a9",
  hudValue: "#cfd8e3",
  cyan: "#00e5ff",
  yellow: "#ffd600",
  up: "#00ff88",
  down: "#ff1744",
};

const MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
const START_INDEX = 14; // candles visible when a run begins
const HOLD_MS = 2500; // pause on the completed setup before looping
const MS_PER_CANDLE = 150;

type Layers = { ob: boolean; struct: boolean; pd: boolean };

interface DrawState {
  tf: Timeframe;
  full: boolean;
  layers: Layers;
  hudFull: boolean;
  playing: boolean;
  tfWord: string;
}

export interface OwlAlgoSimulatorProps {
  variant?: "compact" | "full";
  defaultTimeframe?: Timeframe;
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function OwlAlgoSimulator({
  variant = "compact",
  defaultTimeframe = "M15",
  className = "",
}: OwlAlgoSimulatorProps) {
  const { language } = useLanguage();
  const c = sectionCopy[language].sim;
  const reduce = useReducedMotion();
  const full = variant === "full";

  const [tf, setTf] = useState<Timeframe>(defaultTimeframe);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [layers, setLayers] = useState<Layers>({ ob: true, struct: true, pd: true });
  const [hudFull, setHudFull] = useState(full);
  const [idx, setIdx] = useState(START_INDEX);

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const tRef = useRef(START_INDEX);
  const idxRef = useRef(START_INDEX);
  const holdRef = useRef(0);
  const rafRef = useRef(0);
  const lastTsRef = useRef(0);
  const visibleRef = useRef(false);
  const speedRef = useRef<1 | 2>(1);
  const scaleRef = useRef<{ lo: number; hi: number; tf: Timeframe; cur: number } | null>(null);
  const playingRef = useRef(false);

  const stateRef = useRef<DrawState>({
    tf,
    full,
    layers,
    hudFull,
    playing,
    tfWord: TF_LABEL[tf],
  });
  stateRef.current = { tf, full, layers, hudFull, playing, tfWord: TF_LABEL[tf] };
  speedRef.current = speed;
  playingRef.current = playing;

  /* ---------------- drawing ---------------- */

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const { w: W, h: H, dpr } = sizeRef.current;
    if (!canvas || W < 40 || H < 40) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const st = stateRef.current;
    const sc = getScenario(st.tf);
    const n = sc.n;

    // Time -> current candle + forming progress
    const t = tRef.current;
    const cur = Math.min(n - 1, Math.max(0, Math.floor(t)));
    const p = !st.playing || t >= n - 1 ? 1 : t - cur;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, W, H);

    /* ---- layout ---- */
    const axisW = W < 360 ? 46 : 56;
    const padL = 6;
    const padT = 18;
    const plotW = W - padL - axisW;
    const volH = Math.round(H * 0.1);
    const priceTop = padT;
    const priceBottom = H - volH - 10;
    const priceH = priceBottom - priceTop;
    const volBottom = H - 4;
    const plotRight = padL + plotW;

    // HUD geometry is decided up-front so the price scale can leave room for
    // it — candles never end up hidden behind the dashboard.
    const hudAllowed = st.full ? plotW >= 250 : W >= 300;
    const wantFull = st.full && st.hudFull && W >= 420;
    const fs = st.full ? 10 : 9;
    const rowH = st.full ? 15 : 13;
    const hudBoxH = ((wantFull ? 8 : 3) + 1) * rowH + 8;
    const reserve = hudAllowed && hudBoxH < priceH * 0.55 ? hudBoxH + 12 : 0;
    const mapH = priceH - reserve;

    /* ---- visible window ---- */
    const perCandle = st.full ? 5.5 : 5;
    const cap = Math.max(36, Math.floor(plotW / perCandle));
    const winSize = Math.min(n, cap);
    const start = winSize >= n ? 0 : Math.max(0, Math.min(n - winSize, cur - winSize + 5));
    const end = Math.min(n - 1, start + winSize - 1);
    const step = plotW / winSize;
    const X = (k: number) => padL + (k - start + 0.5) * step;

    // Price scale follows the candles revealed so far and eases toward its
    // target, so the chart "breathes" like a live terminal instead of
    // starting squashed against the final range.
    let tlo = Infinity;
    let thi = -Infinity;
    let maxV = 1;
    for (let k = start; k <= cur; k++) {
      tlo = Math.min(tlo, sc.candles[k].l);
      thi = Math.max(thi, sc.candles[k].h);
      maxV = Math.max(maxV, sc.candles[k].v);
    }
    const minSpan = Math.max(sc.analysis.atr[cur] * 12, 1);
    if (thi - tlo < minSpan) {
      const mid = (thi + tlo) / 2;
      tlo = mid - minSpan / 2;
      thi = mid + minSpan / 2;
    }
    const tpad = (thi - tlo) * 0.07;
    tlo -= tpad;
    thi += tpad;
    const sr = scaleRef.current;
    if (!sr || sr.tf !== st.tf || cur < sr.cur || !st.playing) {
      scaleRef.current = { lo: tlo, hi: thi, tf: st.tf, cur };
    } else {
      sr.lo += (tlo - sr.lo) * 0.14;
      sr.hi += (thi - sr.hi) * 0.14;
      sr.cur = cur;
    }
    const lo = scaleRef.current!.lo;
    const hi = scaleRef.current!.hi;
    const Y = (price: number) => priceTop + ((hi - price) / (hi - lo)) * mapH;

    /* ---- grid + axis ---- */
    ctx.lineWidth = 1;
    ctx.strokeStyle = C.grid;
    ctx.font = `10px ${MONO}`;
    ctx.textBaseline = "middle";
    const ticks = 5;
    const tickVals: number[] = [];
    for (let i = 0; i <= ticks; i++) {
      const price = lo + ((hi - lo) * i) / ticks;
      tickVals.push(price);
      const y = Math.round(Y(price)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(plotRight, y);
      ctx.stroke();
    }
    const vStep = Math.max(1, Math.round(winSize / 6));
    for (let k = start; k <= end; k += vStep) {
      const x = Math.round(X(k)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, priceTop);
      ctx.lineTo(x, priceBottom);
      ctx.stroke();
    }

    // Watermark
    ctx.save();
    ctx.globalAlpha = 0.05;
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${Math.min(plotW * 0.24, 96)}px ${MONO}`;
    ctx.textAlign = "center";
    ctx.fillText("OWLFX", padL + plotW / 2, priceTop + priceH / 2);
    ctx.restore();
    ctx.textAlign = "left";

    // Chart caption (top-left)
    ctx.fillStyle = "#9aa7b8";
    ctx.font = `10px ${MONO}`;
    ctx.fillText(`XAUUSD · ${st.tfWord} · OWLFX ◈ ALGO`, padL + 4, 9);

    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, priceTop - 2, plotW, H - priceTop);
    ctx.clip();

    /* ---- Premium / Discount zones + extremes ---- */
    const rng = rangeAt(sc, cur);
    const span = rng.hi - rng.lo;
    const swingTrend = sc.analysis.swingTrend[cur];
    if (st.layers.pd && span > 0) {
      const bandX = padL + plotW * 0.8;
      const bandW = plotRight - bandX;
      const band = (a: number, b: number, fill: string) => {
        const y1 = Y(b);
        const y2 = Y(a);
        ctx.fillStyle = fill;
        ctx.fillRect(bandX, y1, bandW, Math.max(1, y2 - y1));
      };
      band(rng.hi - span * 0.25, rng.hi, "rgba(242,54,69,0.10)");
      band(rng.lo + span * 0.475, rng.lo + span * 0.525, "rgba(150,160,175,0.16)");
      band(rng.lo, rng.lo + span * 0.25, "rgba(8,153,129,0.10)");

      if (plotW > 250) {
        ctx.font = `9px ${MONO}`;
        ctx.textAlign = "right";
        const lab = (price: number, text: string, color: string, dy: number) => {
          ctx.fillStyle = color;
          ctx.fillText(text, plotRight - 4, Y(price) + dy);
        };
        lab(rng.hi - span * 0.125, `▲ Premium Zone ${st.tfWord}`, "rgba(242,54,69,0.85)", 0);
        lab(rng.lo + span * 0.5, `◈ Equilibrium ${st.tfWord}`, "rgba(170,180,195,0.85)", 0);
        lab(rng.lo + span * 0.125, `▼ Discount Zone ${st.tfWord}`, "rgba(8,153,129,0.95)", 0);
        ctx.textAlign = "left";
      }

      // Right-extended extreme lines
      const extreme = (price: number, fromIdx: number, color: string, text: string, above: boolean) => {
        const y = Math.round(Y(price)) + 0.5;
        const x0 = Math.max(padL, X(Math.max(fromIdx, start)));
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(plotRight, y);
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.font = `9px ${MONO}`;
        ctx.textAlign = "right";
        ctx.fillText(text, plotRight - 4, y + (above ? -7 : 8));
        ctx.textAlign = "left";
      };
      extreme(rng.hi, rng.hiIdx, C.obBear, swingTrend === -1 ? "⬡ Strong High" : "⬡ Weak High", true);
      extreme(rng.lo, rng.loIdx, C.obBull, swingTrend === 1 ? "⬡ Strong Low" : "⬡ Weak Low", false);
    }

    /* ---- Order blocks (body-close mitigation removes them) ---- */
    if (st.layers.ob) {
      const active = sc.analysis.blocks
        .filter((b) => b.created <= cur && !(b.mitigated !== null && b.mitigated <= cur))
        .slice(-3);
      for (const b of active) {
        const left = Math.max(padL, X(b.idx) - step / 2);
        if (left >= plotRight) continue;
        const y1 = Y(Math.min(b.hi, hi));
        const y2 = Y(Math.max(b.lo, lo));
        const bh = Math.max(2, y2 - y1);
        ctx.fillStyle = b.dir === 1 ? "rgba(135,206,250,0.45)" : "rgba(255,182,193,0.45)";
        ctx.fillRect(left, y1, plotRight - left, bh);
        if (bh >= 8) {
          const text = `INSTANT ${b.dir === 1 ? "▲ BUY" : "▼ SELL"} = ${b.hi.toFixed(2)} - ${b.lo.toFixed(2)}`;
          const base = Math.min(10, bh - 1.5);
          let size = base;
          ctx.font = `700 ${base}px ${MONO}`;
          const tw = ctx.measureText(text).width;
          const bw = plotRight - left;
          if (tw > bw * 0.94) size = (base * bw * 0.94) / tw;
          if (size >= 6.5) {
            ctx.font = `700 ${size}px ${MONO}`;
            ctx.fillStyle = "#000000";
            ctx.textAlign = "center";
            ctx.fillText(text, left + bw / 2, y1 + bh / 2);
            ctx.textAlign = "left";
          }
        }
      }
    }

    /* ---- Volume ---- */
    for (let k = start; k <= Math.min(cur, end); k++) {
      const cd = sc.candles[k];
      const vh = (cd.v / maxV) * (volH - 2);
      ctx.fillStyle = cd.c >= cd.o ? "rgba(8,153,129,0.35)" : "rgba(242,54,69,0.35)";
      ctx.fillRect(X(k) - Math.max(1, step * 0.31), volBottom - vh, Math.max(1.5, step * 0.62), vh);
    }

    /* ---- Candles ---- */
    const cw = Math.max(1.5, Math.floor(step * 0.62 * 2) / 2);
    let lastClose = sc.candles[cur].c;
    let lastUp = true;
    for (let k = start; k <= Math.min(cur, end); k++) {
      const cd = sc.candles[k];
      let cc = cd.c;
      let ch = cd.h;
      let cl = cd.l;
      if (k === cur && p < 1) {
        cc = cd.o + (cd.c - cd.o) * p;
        ch = Math.max(cd.o, cc, cd.o + (cd.h - cd.o) * p);
        cl = Math.min(cd.o, cc, cd.o + (cd.l - cd.o) * p);
      }
      const up = cc >= cd.o;
      const x = X(k);
      ctx.strokeStyle = up ? C.bull : C.bear;
      ctx.fillStyle = up ? C.bull : C.bear;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(Math.round(x) + 0.5, Y(ch));
      ctx.lineTo(Math.round(x) + 0.5, Y(cl));
      ctx.stroke();
      const yO = Y(cd.o);
      const yC = Y(cc);
      ctx.fillRect(x - cw / 2, Math.min(yO, yC), cw, Math.max(1, Math.abs(yO - yC)));
      if (k === cur) {
        lastClose = cc;
        lastUp = up;
      }
    }

    /* ---- Market structure ---- */
    if (st.layers.struct) {
      for (const e of sc.analysis.events) {
        if (e.idx > cur || e.idx < start) continue;
        if (e.internal && !st.full) continue;
        const color = e.dir === 1 ? C.bull : C.bear;
        const y = Math.round(Y(e.level)) + 0.5;
        const x1 = Math.max(padL, X(Math.max(e.fromIdx, start)));
        const x2 = X(e.idx);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash(e.internal ? [3, 3] : []);
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = color;
        ctx.font = `600 8.5px ${MONO}`;
        ctx.textAlign = "center";
        ctx.fillText(e.kind, (x1 + x2) / 2, y + (e.dir === 1 ? -5 : 9));
        ctx.textAlign = "left";
      }
      if (step >= 4) {
        ctx.font = `700 8px ${MONO}`;
        ctx.textAlign = "center";
        for (const pv of sc.analysis.pivots) {
          if (pv.conf > cur || pv.idx < start) continue;
          if (pv.type === "H") {
            ctx.fillStyle = C.bear;
            ctx.fillText(pv.label, X(pv.idx), Y(pv.price) - 7);
          } else {
            ctx.fillStyle = C.bull;
            ctx.fillText(pv.label, X(pv.idx), Y(pv.price) + 9);
          }
        }
        ctx.textAlign = "left";
      }
    }

    ctx.restore();

    /* ---- Right price axis ---- */
    ctx.fillStyle = C.bg;
    ctx.fillRect(plotRight, 0, axisW, H);
    ctx.strokeStyle = C.grid;
    ctx.beginPath();
    ctx.moveTo(plotRight + 0.5, 0);
    ctx.lineTo(plotRight + 0.5, H);
    ctx.stroke();
    ctx.fillStyle = C.axisText;
    ctx.font = `10px ${MONO}`;
    const yLive = Y(lastClose);
    for (const v of tickVals) {
      const y = Y(v);
      if (Math.abs(y - yLive) < 11) continue;
      ctx.fillText(v.toFixed(2), plotRight + 6, y);
    }

    // Live price: dotted line + axis pill
    const liveColor = lastUp ? C.bull : C.bear;
    ctx.strokeStyle = liveColor;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(padL, Math.round(yLive) + 0.5);
    ctx.lineTo(plotRight, Math.round(yLive) + 0.5);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = liveColor;
    ctx.fillRect(plotRight + 1, yLive - 8, axisW - 2, 16);
    ctx.fillStyle = "#ffffff";
    ctx.font = `700 10px ${MONO}`;
    ctx.textAlign = "center";
    ctx.fillText(lastClose.toFixed(2), plotRight + axisW / 2, yLive + 0.5);
    ctx.textAlign = "left";

    /* ---- Institutional dashboard HUD ---- */
    if (hudAllowed) {
      const hm = hudAt(sc, cur);
      type Row = [string, string, string];
      const dirTxt =
        hm.dir === 1 ? `▲ UPTREND (${hm.strength}%)` : hm.dir === -1 ? `▼ DOWNTREND (${hm.strength}%)` : `◈ RANGING (${hm.strength}%)`;
      const dirCol = hm.dir === 1 ? C.up : hm.dir === -1 ? C.down : C.yellow;
      const volTxt = hm.volatility === "HIGH" ? "HIGH ⚡" : hm.volatility === "LOW" ? "LOW ◌" : "MEDIUM";
      const volCol = hm.volatility === "HIGH" ? C.yellow : hm.volatility === "LOW" ? C.cyan : C.hudValue;
      const sideTxt = (v: number) => (v === 1 ? "▲ BULL" : v === -1 ? "▼ BEAR" : "◈ NEUTRAL");
      const sideCol = (v: number) => (v === 1 ? C.up : v === -1 ? C.down : C.yellow);

      const rows: Row[] = wantFull
        ? [
            ["SWING TREND", sideTxt(hm.swingTrend), sideCol(hm.swingTrend)],
            ["INT STRUCTURE", sideTxt(hm.intTrend), sideCol(hm.intTrend)],
            ["EMA BIAS", sideTxt(hm.emaBias), sideCol(hm.emaBias)],
            ["RSI MOMENTUM", `${hm.rsi}`, hm.rsi > 56 ? C.up : hm.rsi < 44 ? C.down : C.yellow],
            ["PRICE ZONE", hm.zone, hm.zone === "PREMIUM" ? C.down : hm.zone === "DISCOUNT" ? C.up : C.yellow],
            ["OWL VOLATILITY", volTxt, volCol],
            ["SESSION", hm.session, C.hudValue],
            [
              "FINAL SIGNAL POSITION",
              hm.signal === 1 ? "▲ BUY BIAS" : hm.signal === -1 ? "▼ SELL BIAS" : "◈ SIDEWAY/RANGING",
              hm.signal === 1 ? C.up : hm.signal === -1 ? C.down : C.yellow,
            ],
          ]
        : [
            ["TREND STRENGTH", dirTxt, dirCol],
            ["OWL VOLATILITY", volTxt, volCol],
            ["SQUEEZE (BREAKOUT)", `${hm.squeeze}%`, hm.squeeze > 70 ? C.yellow : C.hudValue],
          ];

      ctx.font = `${fs}px ${MONO}`;
      const labW = Math.max(...rows.map((r) => ctx.measureText(r[0]).width), ctx.measureText("OWLFX").width);
      ctx.font = `700 ${fs}px ${MONO}`;
      const valW = Math.max(...rows.map((r) => ctx.measureText(r[1]).width), ctx.measureText("STATUS").width);
      const boxW = labW + valW + 22;
      const boxH = (rows.length + 1) * rowH + 8;
      if (boxW < plotW * 0.92 && boxH < priceH * 0.9) {
        const bx = plotRight - boxW - 6;
        const by = priceBottom - boxH - 6;
        ctx.fillStyle = C.hudBg;
        ctx.fillRect(bx, by, boxW, boxH);
        ctx.strokeStyle = C.hudBorder;
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + 0.5, by + 0.5, boxW - 1, boxH - 1);
        let ry = by + 4 + rowH / 2;
        ctx.font = `700 ${fs}px ${MONO}`;
        ctx.fillStyle = C.cyan;
        ctx.fillText("OWLFX", bx + 8, ry);
        ctx.fillStyle = C.yellow;
        ctx.textAlign = "right";
        ctx.fillText("STATUS", bx + boxW - 8, ry);
        ctx.textAlign = "left";
        for (const [label, value, color] of rows) {
          ry += rowH;
          ctx.font = `${fs}px ${MONO}`;
          ctx.fillStyle = C.hudLabel;
          ctx.fillText(label, bx + 8, ry);
          ctx.font = `700 ${fs}px ${MONO}`;
          ctx.fillStyle = color;
          ctx.textAlign = "right";
          ctx.fillText(value, bx + boxW - 8, ry);
          ctx.textAlign = "left";
        }
      }
    }
  }, []);

  /* ---------------- animation loop ---------------- */

  const syncIdx = useCallback((i: number) => {
    if (i !== idxRef.current) {
      idxRef.current = i;
      setIdx(i);
    }
  }, []);

  const shouldRun = useCallback(
    () => playingRef.current && visibleRef.current && !document.hidden,
    [],
  );

  const loop = useCallback(
    (ts: number) => {
      if (!shouldRun()) {
        rafRef.current = 0;
        lastTsRef.current = 0;
        return;
      }
      const dt = lastTsRef.current ? Math.min(100, ts - lastTsRef.current) : 16;
      lastTsRef.current = ts;
      const sc = getScenario(stateRef.current.tf);

      if (holdRef.current > 0) {
        holdRef.current -= dt;
        if (holdRef.current <= 0) {
          holdRef.current = 0;
          tRef.current = START_INDEX;
        }
      } else {
        tRef.current += dt / (MS_PER_CANDLE / speedRef.current);
        if (tRef.current >= sc.n - 1) {
          tRef.current = sc.n - 1;
          holdRef.current = HOLD_MS;
        }
      }
      syncIdx(Math.min(sc.n - 1, Math.floor(tRef.current)));
      draw();
      rafRef.current = requestAnimationFrame(loop);
    },
    [draw, shouldRun, syncIdx],
  );

  const kick = useCallback(() => {
    if (!rafRef.current && shouldRun()) {
      lastTsRef.current = 0;
      rafRef.current = requestAnimationFrame(loop);
    }
  }, [loop, shouldRun]);

  /* ---------------- lifecycle ---------------- */

  // Size / DPR (capped at 2)
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const resize = () => {
      // clientWidth/Height ignore ancestor CSS transforms (scroll-scale)
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sizeRef.current = { w, h, dpr };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      draw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [draw]);

  // Pause when off-screen / tab hidden
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          kick();
          draw();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(wrap);
    const onVis = () => kick();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [kick, draw]);

  // Reduced motion: start on the completed frame, paused. Otherwise autoplay.
  useEffect(() => {
    const sc = getScenario(stateRef.current.tf);
    if (reduce) {
      tRef.current = sc.n - 1;
      syncIdx(sc.n - 1);
      setPlaying(false);
    } else {
      setPlaying(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  useEffect(() => {
    if (playing) kick();
  }, [playing, kick]);

  // Timeframe switch -> a different scenario
  const firstTf = useRef(true);
  useEffect(() => {
    if (firstTf.current) {
      firstTf.current = false;
      return;
    }
    const sc = getScenario(tf);
    holdRef.current = 0;
    tRef.current = reduce ? sc.n - 1 : START_INDEX;
    syncIdx(Math.floor(tRef.current));
    draw();
  }, [tf, reduce, draw, syncIdx]);

  // Re-render the static frame whenever the controls change
  useEffect(() => {
    draw();
  });

  /* ---------------- controls ---------------- */

  const sc = getScenario(tf);
  const replay = () => {
    holdRef.current = 0;
    tRef.current = START_INDEX;
    syncIdx(START_INDEX);
    setPlaying(true);
    draw();
  };
  const scrub = (v: number) => {
    setPlaying(false);
    playingRef.current = false;
    holdRef.current = 0;
    tRef.current = v;
    syncIdx(v);
    draw();
  };

  const cd = sc.candles[Math.min(idx, sc.n - 1)];
  const up = cd.c >= cd.o;
  const phaseK = phaseIndex(sc, Math.min(idx, sc.n - 1));
  const phaseText = c.phases[tf][phaseK] ?? "";

  const pill = (active: boolean) =>
    `rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
      active
        ? "bg-amber-300 text-slate-950"
        : "bg-white/[0.06] text-slate-300 hover:bg-white/10 hover:text-white"
    }`;
  const iconBtn =
    "flex h-7 w-7 items-center justify-center rounded-md bg-white/[0.06] text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300";

  const tfs: Timeframe[] = full ? TIMEFRAMES : ["M5", "M15", "H1"];

  return (
    <div className={`flex h-full w-full min-w-0 flex-col ${className}`}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2 sm:px-4">
        <span className="flex items-center gap-2 font-mono text-[11px] font-bold text-white">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          XAUUSD
          <span className="hidden rounded bg-white/[0.07] px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-slate-400 min-[400px]:inline">
            {c.demoTag}
          </span>
        </span>

        <div role="tablist" aria-label={c.tfAria} className="flex items-center gap-1">
          {tfs.map((x) => (
            <button
              key={x}
              type="button"
              role="tab"
              aria-selected={tf === x}
              onClick={() => setTf(x)}
              className={pill(tf === x)}
            >
              {x}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          {full && (
            <button
              type="button"
              onClick={() => setSpeed(speed === 1 ? 2 : 1)}
              aria-label={c.speed}
              className={`${iconBtn} w-auto px-2 font-mono text-[11px] font-bold`}
            >
              {speed}x
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (!playing && tRef.current >= sc.n - 1) replay();
              else setPlaying(!playing);
            }}
            aria-label={playing ? c.pause : c.play}
            className={iconBtn}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button type="button" onClick={replay} aria-label={c.replay} className={iconBtn}>
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {full && (
        <div className="flex flex-wrap items-center gap-1.5 px-3 pb-2 sm:px-4" role="group" aria-label={c.layersAria}>
          {(
            [
              ["ob", c.layerOb],
              ["struct", c.layerStruct],
              ["pd", c.layerPd],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={layers[key]}
              onClick={() => setLayers({ ...layers, [key]: !layers[key] })}
              className={pill(layers[key])}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={hudFull}
            onClick={() => setHudFull(!hudFull)}
            className={pill(hudFull)}
          >
            {hudFull ? c.hudFull : c.hudCompact}
          </button>
        </div>
      )}

      {/* Canvas */}
      <div
        ref={wrapRef}
        className={`relative w-full min-w-0 overflow-hidden ${
          full ? "h-[340px] sm:h-[440px]" : "min-h-[200px] flex-1"
        }`}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={c.canvasLabel}
          className="absolute inset-0 h-full w-full"
        />
      </div>

      {full && (
        <div className="space-y-2.5 px-3 py-3 sm:px-4">
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={sc.n - 1}
              value={Math.min(idx, sc.n - 1)}
              onChange={(e) => scrub(Number(e.target.value))}
              aria-label={c.timeline}
              className="h-1.5 w-full cursor-pointer accent-amber-300"
            />
            <span className="shrink-0 font-mono text-[11px] text-slate-400">
              {c.candle} {Math.min(idx, sc.n - 1) + 1}/{sc.n}
            </span>
          </div>

          <div
            className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px]"
            aria-live="off"
          >
            {(
              [
                ["O", cd.o],
                ["H", cd.h],
                ["L", cd.l],
                ["C", cd.c],
              ] as const
            ).map(([k, v]) => (
              <span key={k} className="text-slate-400">
                {k}{" "}
                <span className={up ? "text-[#089981]" : "text-[#F23645]"}>
                  {v.toFixed(2)}
                </span>
              </span>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-slate-300">
            <span className="mr-2 rounded bg-amber-300/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-200">
              {c.phase} {phaseK + 1}/{c.phases[tf].length}
            </span>
            {phaseText}
          </p>
          <p className="text-[10px] leading-relaxed text-slate-500">{c.disclaimer}</p>
        </div>
      )}
    </div>
  );
}
