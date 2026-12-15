import { useEffect, useRef } from "react";

/**
 * Liquid-gold neural plexus: a 3-layer depth field on one 2D canvas.
 *   far   – dim champagne dust
 *   mid   – glowing nodes joined by fine golden wire + faint facets
 *   front – large out-of-focus bokeh orbs
 * Glow is drawn from cached radial-gradient sprites (no per-frame shadowBlur).
 */

type Layer = 0 | 1; // 0 far, 1 mid
interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  layer: Layer;
  sprite: number;
  phase: number;
}
interface Bokeh {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  sprite: number;
  alpha: number;
}

const GLOBAL_ALPHA = 0.42; // keeps text/cards/photos readable
const NODE_COLORS = ["#F59E0B", "#D4AF37", "#FDE68A"];
const FAR_COLOR = "#E8D5A3";
const MAX_PARALLAX = 10;

function makeSprite(color: string, size: number, soft = false): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const h = size / 2;
  const grad = g.createRadialGradient(h, h, 0, h, h, h);
  if (soft) {
    grad.addColorStop(0, hexA(color, 0.32));
    grad.addColorStop(0.72, hexA(color, 0.16));
    grad.addColorStop(0.9, hexA(color, 0.26)); // faint lens rim
    grad.addColorStop(1, hexA(color, 0));
  } else {
    grad.addColorStop(0, hexA(color, 1));
    grad.addColorStop(0.25, hexA(color, 0.55));
    grad.addColorStop(1, hexA(color, 0));
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

export function GoldPlexusBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Cached sprites (built once)
    const nodeSprites = NODE_COLORS.map((c) => makeSprite(c, 64));
    const farSprite = makeSprite(FAR_COLOR, 32);
    const bokehSprites = ["#F59E0B", "#D4AF37", "#FDE68A"].map((c) => makeSprite(c, 128, true));

    let W = 0;
    let H = 0;
    let nodes: Node[] = [];
    let bokeh: Bokeh[] = [];
    let linkDist = 150;
    let raf = 0;
    let last = 0;
    let running = false;
    const mouse = { tx: 0, ty: 0, x: 0, y: 0 };

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const desktop = W >= 1024;
      const mobile = W < 768;
      const total = desktop ? 64 : mobile ? 28 : 46;
      const farN = Math.round(total * 0.32);
      linkDist = mobile ? 105 : desktop ? 155 : 130;
      nodes = [];
      for (let i = 0; i < total; i++) {
        const far = i < farN;
        const sp = far ? 4 : 9; // px/s
        nodes.push({
          x: rnd(0, W),
          y: rnd(0, H),
          vx: rnd(-sp, sp),
          vy: rnd(-sp, sp),
          r: far ? rnd(0.7, 1.4) : rnd(1.6, 3.1),
          layer: far ? 0 : 1,
          sprite: Math.floor(Math.random() * NODE_COLORS.length),
          phase: rnd(0, Math.PI * 2),
        });
      }
      const bn = desktop ? 5 : mobile ? 3 : 4;
      bokeh = [];
      for (let i = 0; i < bn; i++) {
        // hug the edges for cinematic depth
        const edgeX = Math.random() < 0.5 ? rnd(-0.05, 0.22) : rnd(0.78, 1.05);
        bokeh.push({
          x: edgeX * W,
          y: rnd(0.05, 0.95) * H,
          vx: rnd(-5, 5),
          vy: rnd(-4, 4),
          r: rnd(mobile ? 36 : 54, mobile ? 70 : 118),
          sprite: Math.floor(Math.random() * bokehSprites.length),
          alpha: rnd(0.35, 0.65),
        });
      }
    };

    const step = (dt: number) => {
      const m = 40;
      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < -m) n.x = W + m;
        else if (n.x > W + m) n.x = -m;
        if (n.y < -m) n.y = H + m;
        else if (n.y > H + m) n.y = -m;
      }
      for (const b of bokeh) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x < -b.r) b.x = W + b.r;
        else if (b.x > W + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = H + b.r;
        else if (b.y > H + b.r) b.y = -b.r;
      }
      // damped parallax
      mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 2.2);
      mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 2.2);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, W, H);

      // Warm ambient glow, upper-right focal area (flatters the hero / Wan)
      const g1 = ctx.createRadialGradient(W * 0.78, H * 0.24, 0, W * 0.78, H * 0.24, Math.max(W, H) * 0.55);
      g1.addColorStop(0, "rgba(245,158,11,0.13)");
      g1.addColorStop(0.5, "rgba(212,175,55,0.05)");
      g1.addColorStop(1, "rgba(212,175,55,0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, W, H);

      const px = mouse.x * MAX_PARALLAX;
      const py = mouse.y * MAX_PARALLAX;
      const mid: { x: number; y: number; n: Node }[] = [];

      // --- far dust
      ctx.globalAlpha = GLOBAL_ALPHA * 1.1;
      for (const n of nodes) {
        if (n.layer !== 0) continue;
        const s = n.r * 7;
        ctx.drawImage(farSprite, n.x + px * 0.2 - s / 2, n.y + py * 0.2 - s / 2, s, s);
      }

      // --- mid plexus
      for (const n of nodes) if (n.layer === 1) mid.push({ x: n.x + px * 0.6, y: n.y + py * 0.6, n });

      const edges: Array<[number, number, number]> = [];
      const adj: boolean[][] = mid.map(() => new Array(mid.length).fill(false));
      ctx.lineWidth = 1;
      for (let i = 0; i < mid.length; i++) {
        for (let j = i + 1; j < mid.length; j++) {
          const dx = mid[i].x - mid[j].x;
          const dy = mid[i].y - mid[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDist * linkDist) {
            const d = Math.sqrt(d2);
            edges.push([i, j, 1 - d / linkDist]);
            if (d < linkDist * 0.8) adj[i][j] = adj[j][i] = true;
          }
        }
      }

      // faint triangular facets (capped)
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(212,175,55,0.034)";
      let tris = 0;
      for (const [i, j] of edges) {
        if (tris >= 12) break;
        if (!adj[i][j]) continue;
        for (let k = j + 1; k < mid.length && tris < 12; k++) {
          if (adj[i][k] && adj[j][k]) {
            ctx.beginPath();
            ctx.moveTo(mid[i].x, mid[i].y);
            ctx.lineTo(mid[j].x, mid[j].y);
            ctx.lineTo(mid[k].x, mid[k].y);
            ctx.closePath();
            ctx.fill();
            tris++;
            break;
          }
        }
      }

      // wireframe
      for (const [i, j, a] of edges) {
        ctx.strokeStyle = `rgba(212,175,55,${Math.min(0.5, (0.1 + a * 0.62) * GLOBAL_ALPHA * 1.5).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(mid[i].x, mid[i].y);
        ctx.lineTo(mid[j].x, mid[j].y);
        ctx.stroke();
      }

      // glowing nodes (sprite glow + crisp core)
      for (const p of mid) {
        const n = p.n;
        const tw = 0.75 + 0.25 * Math.sin(time * 0.0012 + n.phase);
        const s = n.r * 10;
        ctx.globalAlpha = Math.min(0.85, GLOBAL_ALPHA * 1.9 * tw);
        ctx.drawImage(nodeSprites[n.sprite], p.x - s / 2, p.y - s / 2, s, s);
        ctx.globalAlpha = Math.min(1, GLOBAL_ALPHA * 2.2 * tw);
        ctx.fillStyle = "#FDE68A";
        ctx.beginPath();
        ctx.arc(p.x, p.y, n.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      // --- foreground bokeh
      for (const b of bokeh) {
        const s = b.r * 2;
        ctx.globalAlpha = Math.min(0.9, GLOBAL_ALPHA * 1.5 * b.alpha);
        ctx.drawImage(bokehSprites[b.sprite], b.x + px * 1.0 - b.r, b.y + py * 1.0 - b.r, s, s);
      }
      ctx.globalAlpha = 1;

      // --- dark centre vignette so copy stays razor-sharp
      const v = ctx.createRadialGradient(W / 2, H * 0.48, 0, W / 2, H * 0.48, Math.max(W, H) * 0.62);
      v.addColorStop(0, "rgba(6,9,14,0.4)");
      v.addColorStop(0.55, "rgba(6,9,14,0.16)");
      v.addColorStop(1, "rgba(6,9,14,0)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, W, H);
    };

    const loop = (ts: number) => {
      if (!running) return;
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
      last = ts;
      step(dt);
      draw(ts);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduceMq.matches || document.hidden) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onVis = () => (document.hidden ? stop() : start());
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.tx = (e.clientX / W - 0.5) * 2;
      mouse.ty = (e.clientY / H - 0.5) * 2;
    };
    let resizeT = 0;
    const onResize = () => {
      window.clearTimeout(resizeT);
      resizeT = window.setTimeout(() => {
        build();
        if (!running) draw(0);
      }, 150);
    };
    const onMq = () => {
      if (reduceMq.matches) {
        stop();
        draw(0);
      } else start();
    };

    build();
    if (reduceMq.matches) {
      // one crisp static frame, no animation loop
      for (let i = 0; i < 40; i++) step(0.5);
      draw(0);
    } else {
      start();
    }

    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", onResize);
    reduceMq.addEventListener("change", onMq);
    if (finePointer) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      stop();
      window.clearTimeout(resizeT);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
      reduceMq.removeEventListener("change", onMq);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
