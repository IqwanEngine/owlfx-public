/**
 * Deterministic XAUUSD scenarios + Smart-Money-Concepts analysis for the
 * OWL ALGO simulator. Pure functions, no DOM — safe to unit-test in Node.
 *
 * Everything here is ILLUSTRATIVE, seeded data. It is not live or historical
 * market data.
 */

export type Timeframe = "M1" | "M5" | "M15" | "M30" | "H1";
export const TIMEFRAMES: Timeframe[] = ["M1", "M5", "M15", "M30", "H1"];
export const TF_LABEL: Record<Timeframe, string> = {
  M1: "1m",
  M5: "5m",
  M15: "15m",
  M30: "30m",
  H1: "1H",
};

export interface Candle {
  o: number;
  h: number;
  l: number;
  c: number;
  v: number;
}

export interface Pivot {
  idx: number;
  /** index at which the pivot becomes visible (idx + lookback) */
  conf: number;
  type: "H" | "L";
  price: number;
  label: "HH" | "LH" | "HL" | "LL";
}

export interface StructEvent {
  kind: "BOS" | "CHoCH";
  dir: 1 | -1;
  level: number;
  fromIdx: number;
  idx: number;
  internal: boolean;
}

export interface OrderBlock {
  dir: 1 | -1;
  /** candle the block is anchored to */
  idx: number;
  /** candle at which the block is created (the structure break) */
  created: number;
  hi: number;
  lo: number;
  /** first candle that CLOSES beyond the far boundary, or null */
  mitigated: number | null;
}

export interface Analysis {
  pivots: Pivot[];
  events: StructEvent[];
  blocks: OrderBlock[];
  ema9: number[];
  ema21: number[];
  rsi: number[];
  atr: number[];
  squeeze: number[];
  /** swing / internal trend state after each candle: 1 | -1 | 0 */
  swingTrend: number[];
  intTrend: number[];
}

export interface Scenario {
  tf: Timeframe;
  n: number;
  seed: number;
  /** [fraction, price, volatility] */
  way: Array<[number, number, number]>;
  sweeps: Array<{ f: number; dir: 1 | -1; extra: number }>;
  swingL: number;
  intL: number;
  /** fractions at which each caption phase starts (parallel to copy.phases[tf]) */
  phaseAt: number[];
  candles: Candle[];
  analysis: Analysis;
}

/* ------------------------------------------------------------------ */
/*  Seeded PRNG                                                        */
/* ------------------------------------------------------------------ */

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

function interp(way: Scenario["way"], f: number): [number, number] {
  if (f <= way[0][0]) return [way[0][1], way[0][2]];
  for (let i = 1; i < way.length; i++) {
    if (f <= way[i][0]) {
      const [f0, p0, v0] = way[i - 1];
      const [f1, p1, v1] = way[i];
      const k = (f - f0) / Math.max(1e-9, f1 - f0);
      return [p0 + (p1 - p0) * k, v0 + (v1 - v0) * k];
    }
  }
  const last = way[way.length - 1];
  return [last[1], last[2]];
}

const r2 = (x: number) => Math.round(x * 100) / 100;

function buildCandles(
  sc: Pick<Scenario, "n" | "seed" | "way" | "sweeps">,
): Candle[] {
  const rnd = mulberry32(sc.seed);
  const out: Candle[] = [];
  let prev = sc.way[0][1];
  for (let i = 0; i < sc.n; i++) {
    const f = i / (sc.n - 1);
    const [p, v] = interp(sc.way, f);
    const target = p + Math.sin(i * 0.9 + sc.seed) * v * 0.7 + (rnd() - 0.5) * v * 1.1;
    const o = prev;
    let c = o + (target - o) * 0.6 + (rnd() - 0.5) * v * 0.5;
    let h = Math.max(o, c) + rnd() * v * 0.7;
    let l = Math.min(o, c) - rnd() * v * 0.7;
    for (const s of sc.sweeps) {
      if (Math.abs(f - s.f) < 0.5 / sc.n) {
        if (s.dir === -1) l -= s.extra;
        else h += s.extra;
      }
    }
    const vol = 40 + (Math.abs(c - o) / Math.max(v, 0.01)) * 30 + rnd() * 35;
    out.push({ o: r2(o), h: r2(h), l: r2(l), c: r2(c), v: Math.round(vol) });
    prev = c;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/*  Analysis                                                           */
/* ------------------------------------------------------------------ */

function findPivots(c: Candle[], L: number): Pivot[] {
  const raw: Pivot[] = [];
  for (let i = L; i < c.length - L; i++) {
    let isH = true;
    let isL = true;
    for (let k = 1; k <= L; k++) {
      if (c[i].h <= c[i - k].h || c[i].h < c[i + k].h) isH = false;
      if (c[i].l >= c[i - k].l || c[i].l > c[i + k].l) isL = false;
    }
    if (isH) raw.push({ idx: i, conf: i + L, type: "H", price: c[i].h, label: "HH" });
    if (isL) raw.push({ idx: i, conf: i + L, type: "L", price: c[i].l, label: "LL" });
  }
  raw.sort((a, b) => a.conf - b.conf || a.idx - b.idx);
  let pH: Pivot | null = null;
  let pL: Pivot | null = null;
  for (const p of raw) {
    if (p.type === "H") {
      p.label = !pH || p.price > pH.price ? "HH" : "LH";
      pH = p;
    } else {
      p.label = !pL || p.price > pL.price ? "HL" : "LL";
      pL = p;
    }
  }
  return raw;
}

function findEvents(c: Candle[], pivots: Pivot[], internal: boolean) {
  const events: StructEvent[] = [];
  const trend: number[] = new Array(c.length).fill(0);
  let pi = 0;
  let hi: Pivot | null = null;
  let lo: Pivot | null = null;
  let t = 0;
  for (let i = 0; i < c.length; i++) {
    while (pi < pivots.length && pivots[pi].conf <= i) {
      const p = pivots[pi++];
      if (p.type === "H") hi = p;
      else lo = p;
    }
    if (hi && c[i].c > hi.price) {
      events.push({
        kind: t === -1 ? "CHoCH" : "BOS",
        dir: 1,
        level: hi.price,
        fromIdx: hi.idx,
        idx: i,
        internal,
      });
      t = 1;
      hi = null;
    } else if (lo && c[i].c < lo.price) {
      events.push({
        kind: t === 1 ? "CHoCH" : "BOS",
        dir: -1,
        level: lo.price,
        fromIdx: lo.idx,
        idx: i,
        internal,
      });
      t = -1;
      lo = null;
    }
    trend[i] = t;
  }
  return { events, trend };
}

function buildBlocks(c: Candle[], events: StructEvent[]): OrderBlock[] {
  const blocks: OrderBlock[] = [];
  for (const e of events) {
    if (e.internal) continue;
    let best = -1;
    for (let k = e.fromIdx; k < e.idx; k++) {
      if (e.dir === 1) {
        if (best < 0 || c[k].l < c[best].l) best = k;
      } else if (best < 0 || c[k].h > c[best].h) best = k;
    }
    if (best < 0) continue;
    const b: OrderBlock = {
      dir: e.dir,
      idx: best,
      created: e.idx,
      hi: c[best].h,
      lo: c[best].l,
      mitigated: null,
    };
    for (let k = e.idx + 1; k < c.length; k++) {
      if (
        (b.dir === 1 && c[k].c < b.lo) ||
        (b.dir === -1 && c[k].c > b.hi)
      ) {
        b.mitigated = k; // body-close mitigation
        break;
      }
    }
    blocks.push(b);
  }
  return blocks;
}

function ema(vals: number[], period: number) {
  const k = 2 / (period + 1);
  const out: number[] = [];
  vals.forEach((v, i) => out.push(i === 0 ? v : v * k + out[i - 1] * (1 - k)));
  return out;
}

function analyse(c: Candle[], swingL: number, intL: number): Analysis {
  const swingP = findPivots(c, swingL);
  const intP = findPivots(c, intL);
  const sw = findEvents(c, swingP, false);
  const it = findEvents(c, intP, true);
  const closes = c.map((x) => x.c);

  // RSI(14), Wilder
  const rsi: number[] = [];
  let g = 0;
  let l = 0;
  for (let i = 0; i < c.length; i++) {
    if (i === 0) {
      rsi.push(50);
      continue;
    }
    const d = closes[i] - closes[i - 1];
    const gain = Math.max(d, 0);
    const loss = Math.max(-d, 0);
    if (i <= 14) {
      g += gain / 14;
      l += loss / 14;
    } else {
      g = (g * 13 + gain) / 14;
      l = (l * 13 + loss) / 14;
    }
    rsi.push(l === 0 ? 100 : 100 - 100 / (1 + g / l));
  }

  // ATR(14)
  const tr = c.map((x, i) =>
    i === 0 ? x.h - x.l : Math.max(x.h - x.l, Math.abs(x.h - c[i - 1].c), Math.abs(x.l - c[i - 1].c)),
  );
  const atr = ema(tr, 14);

  // Squeeze (0..100): how tight the last 10 bars are vs the last 40
  const squeeze = c.map((_, i) => {
    const a = c.slice(Math.max(0, i - 9), i + 1);
    const b = c.slice(Math.max(0, i - 39), i + 1);
    const ra = Math.max(...a.map((x) => x.h)) - Math.min(...a.map((x) => x.l));
    const rb = Math.max(...b.map((x) => x.h)) - Math.min(...b.map((x) => x.l));
    return Math.round(Math.max(0, Math.min(100, (1 - ra / Math.max(rb, 1e-6)) * 100)));
  });

  const blocks = buildBlocks(c, [...sw.events]);
  return {
    pivots: swingP,
    events: [...sw.events, ...it.events].sort((a, b) => a.idx - b.idx),
    blocks,
    ema9: ema(closes, 9),
    ema21: ema(closes, 21),
    rsi,
    atr,
    squeeze,
    swingTrend: sw.trend,
    intTrend: it.trend,
  };
}

/* ------------------------------------------------------------------ */
/*  The five scenarios                                                 */
/* ------------------------------------------------------------------ */

type ScenarioDef = Omit<Scenario, "candles" | "analysis">;

const DEFS: Record<Timeframe, ScenarioDef> = {
  // Fast scalping range: liquidity wick, rapid CHoCH, instant buy bounce.
  M1: {
    tf: "M1",
    n: 80,
    seed: 101,
    way: [
      [0, 2671, 0.6], [0.1, 2667, 0.6], [0.16, 2669, 0.6], [0.26, 2659, 0.8],
      [0.3, 2661, 0.7], [0.36, 2664.5, 0.7], [0.4, 2662, 0.6], [0.5, 2672, 0.9],
      [0.58, 2670, 0.7], [0.68, 2678, 0.9], [0.8, 2676, 0.8], [1, 2681, 0.9],
    ],
    sweeps: [{ f: 0.27, dir: -1, extra: 1.6 }],
    swingL: 3,
    intL: 2,
    phaseAt: [0, 0.24, 0.4, 0.62],
  },
  // Clean intraday bullish displacement + OB retest.
  M5: {
    tf: "M5",
    n: 84,
    seed: 55,
    way: [
      [0, 2680, 0.9], [0.12, 2678, 0.9], [0.2, 2684, 1], [0.28, 2682, 1],
      [0.36, 2696, 1.8], [0.45, 2690, 1.4], [0.6, 2706, 1.8], [0.7, 2702, 1.3],
      [0.85, 2718, 1.9], [1, 2716, 1.5],
    ],
    sweeps: [],
    swingL: 4,
    intL: 2,
    phaseAt: [0, 0.3, 0.42, 0.52],
  },
  // Full SMC cycle: Asia range -> sweep -> BOS -> buy expansion -> distribution -> sell -> CHoCH.
  M15: {
    tf: "M15",
    n: 88,
    seed: 1507,
    way: [
      [0, 2652, 0.9], [0.17, 2651, 0.9], [0.22, 2644, 1.4], [0.255, 2636.5, 1.8],
      [0.275, 2640, 1.4], [0.3, 2659, 1.7], [0.36, 2672, 1.6], [0.4, 2664, 1.3],
      [0.47, 2690, 2], [0.51, 2680, 1.6], [0.58, 2714, 2.3], [0.62, 2708, 1.5],
      [0.66, 2714.5, 1.4], [0.7, 2709, 1.4], [0.73, 2711, 1.5], [0.8, 2668, 2.4],
      [0.86, 2660, 1.8], [0.9, 2664, 1.5], [1, 2656, 1.7],
    ],
    sweeps: [{ f: 0.26, dir: -1, extra: 2.4 }],
    swingL: 4,
    intL: 2,
    phaseAt: [0, 0.18, 0.31, 0.4, 0.6, 0.7, 0.84],
  },
  // Higher-timeframe swing structure with wide premium/discount.
  M30: {
    tf: "M30",
    n: 80,
    seed: 3030,
    way: [
      [0, 2600, 3], [0.12, 2625, 3.5], [0.22, 2610, 3], [0.34, 2650, 4],
      [0.44, 2632, 3.5], [0.58, 2685, 4.5], [0.68, 2662, 4], [0.8, 2710, 5],
      [0.9, 2695, 4], [1, 2704, 4],
    ],
    sweeps: [],
    swingL: 5,
    intL: 2,
    phaseAt: [0, 0.3, 0.55, 0.78],
  },
  // Institutional macro trend with strong swing order blocks.
  H1: {
    tf: "H1",
    n: 76,
    seed: 4242,
    way: [
      [0, 2520, 4], [0.1, 2545, 4.5], [0.18, 2532, 4], [0.3, 2580, 5.5],
      [0.38, 2562, 5], [0.5, 2625, 6.5], [0.58, 2605, 6], [0.7, 2680, 7],
      [0.78, 2660, 6], [0.9, 2730, 7.5], [1, 2720, 6],
    ],
    sweeps: [],
    swingL: 5,
    intL: 2,
    phaseAt: [0, 0.28, 0.5, 0.72],
  },
};

const cache = new Map<Timeframe, Scenario>();

export function getScenario(tf: Timeframe): Scenario {
  let s = cache.get(tf);
  if (!s) {
    const def = DEFS[tf];
    const candles = buildCandles(def);
    s = { ...def, candles, analysis: analyse(candles, def.swingL, def.intL) };
    cache.set(tf, s);
  }
  return s;
}

export function phaseIndex(sc: Scenario, i: number): number {
  const f = i / (sc.n - 1);
  let k = 0;
  sc.phaseAt.forEach((at, j) => {
    if (f >= at) k = j;
  });
  return k;
}

/** Number of caption phases per timeframe (must match copy.phases[tf].length). */
export const PHASE_COUNT: Record<Timeframe, number> = {
  M1: DEFS.M1.phaseAt.length,
  M5: DEFS.M5.phaseAt.length,
  M15: DEFS.M15.phaseAt.length,
  M30: DEFS.M30.phaseAt.length,
  H1: DEFS.H1.phaseAt.length,
};

/* ------------------------------------------------------------------ */
/*  HUD metrics at candle i                                            */
/* ------------------------------------------------------------------ */

export interface HudMetrics {
  dir: 1 | -1 | 0;
  strength: number;
  volatility: "HIGH" | "MEDIUM" | "LOW";
  squeeze: number;
  swingTrend: number;
  intTrend: number;
  emaBias: number;
  rsi: number;
  zone: "PREMIUM" | "DISCOUNT" | "EQUILIBRIUM";
  session: "ASIA" | "LONDON" | "NEW YORK";
  signal: 1 | -1 | 0;
}

export function rangeAt(sc: Scenario, i: number, window = 60) {
  const from = Math.max(0, i - window + 1);
  let hi = -Infinity;
  let lo = Infinity;
  let hiIdx = from;
  let loIdx = from;
  for (let k = from; k <= i; k++) {
    if (sc.candles[k].h > hi) {
      hi = sc.candles[k].h;
      hiIdx = k;
    }
    if (sc.candles[k].l < lo) {
      lo = sc.candles[k].l;
      loIdx = k;
    }
  }
  return { hi, lo, hiIdx, loIdx };
}

export function hudAt(sc: Scenario, i: number): HudMetrics {
  const a = sc.analysis;
  const c = sc.candles[i];
  const gap = a.ema9[i] - a.ema21[i];
  const atr = Math.max(a.atr[i], 1e-6);
  const swing = a.swingTrend[i];
  let strength = Math.round(Math.min(100, (Math.abs(gap) / atr) * 55 + (swing !== 0 ? 18 : 0)));
  strength = Math.max(8, strength);
  const emaBias = gap > atr * 0.15 ? 1 : gap < -atr * 0.15 ? -1 : 0;
  const dir: 1 | -1 | 0 = strength < 38 ? 0 : gap >= 0 ? 1 : -1;

  const from = Math.max(0, i - 49);
  const avgAtr = a.atr.slice(from, i + 1).reduce((s, x) => s + x, 0) / (i - from + 1);
  const ratio = a.atr[i] / Math.max(avgAtr, 1e-6);
  const volatility = ratio > 1.15 ? "HIGH" : ratio < 0.85 ? "LOW" : "MEDIUM";

  const r = rangeAt(sc, i);
  const pos = (c.c - r.lo) / Math.max(r.hi - r.lo, 1e-6);
  const zone = pos > 0.75 ? "PREMIUM" : pos < 0.25 ? "DISCOUNT" : "EQUILIBRIUM";

  const f = i / (sc.n - 1);
  const session = f < 0.34 ? "ASIA" : f < 0.67 ? "LONDON" : "NEW YORK";

  const rsiV = a.rsi[i];
  const rsiDir = rsiV > 56 ? 1 : rsiV < 44 ? -1 : 0;
  const score =
    swing +
    a.intTrend[i] +
    emaBias +
    rsiDir +
    (zone === "DISCOUNT" ? 1 : zone === "PREMIUM" ? -1 : 0);
  const signal: 1 | -1 | 0 = score >= 2 ? 1 : score <= -2 ? -1 : 0;

  return {
    dir,
    strength,
    volatility,
    squeeze: a.squeeze[i],
    swingTrend: swing,
    intTrend: a.intTrend[i],
    emaBias,
    rsi: Math.round(rsiV),
    zone,
    session,
    signal,
  };
}
