import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Cpu,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

// Bentuk trend hiasan. Gantikan dengan data sebenar dari API anda.
const TRADER_TREND = [12, 14, 13, 17, 16, 19, 22, 21, 25, 27, 26, 30, 33, 35];
const VOLUME_BARS = [38, 44, 41, 52, 49, 58, 61, 57, 66, 72, 70, 84];

function useLiveCount(start: number, intervalMs = 4500) {
  const [count, setCount] = useState(start);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setCount((p) => p + Math.floor(Math.random() * 3) + 1),
      intervalMs,
    );
    return () => clearInterval(id);
  }, [intervalMs]);
  return count;
}

const BentoCard: React.FC<{
  className?: string;
  children: React.ReactNode;
}> = ({ className = "", children }) => (
  <article
    className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900 p-5 sm:p-6
      transition-[transform,border-color,background-color] duration-300 ease-out
      hover:-translate-y-0.5 hover:border-white/[0.14] hover:bg-ink-800
      motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`}
  >
    {children}
  </article>
);

const CardLabel: React.FC<{
  icon: React.ElementType;
  children: React.ReactNode;
}> = ({ icon: Icon, children }) => (
  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
    <Icon
      className="h-3.5 w-3.5 text-zinc-400 transition-colors duration-300 group-hover:text-accent"
      aria-hidden
    />
    <span>{children}</span>
  </div>
);

const Sparkline: React.FC<{ data: number[] }> = ({ data }) => {
  const w = 240,
    h = 64;
  const max = Math.max(...data),
    min = Math.min(...data);
  const step = w / (data.length - 1);
  const y = (v: number) => h - ((v - min) / (max - min)) * (h - 8) - 4;
  const line = data
    .map((v, i) => `${i ? "L" : "M"}${i * step},${y(v)}`)
    .join(" ");
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className="h-16 w-full"
      aria-hidden
    >
      <path d={`${line} L${w},${h} L0,${h} Z`} className="fill-accent/[0.08]" />
      <path
        d={line}
        className="fill-none stroke-accent"
        strokeWidth={1.75}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};

const MiniBars: React.FC<{ data: number[] }> = ({ data }) => {
  const max = Math.max(...data);
  return (
    <div className="flex h-14 items-end gap-1" aria-hidden>
      {data.map((v, i) => (
        <span
          key={i}
          style={{ height: `${(v / max) * 100}%` }}
          className={`flex-1 rounded-sm transition-colors duration-300 ${
            i === data.length - 1
              ? "bg-accent"
              : "bg-white/[0.08] group-hover:bg-white/[0.14]"
          }`}
        />
      ))}
    </div>
  );
};

const LiveDot: React.FC = () => (
  <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
  </span>
);

interface HeroSectionProps {
  onExploreAlgo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreAlgo }) => {
  const { t } = useLanguage();
  const traderCount = useLiveCount(5840);

  const trustBadges = [
    { icon: ShieldCheck, label: t.hero.badgeLiquidity },
    { icon: Zap, label: t.hero.badgeExecution },
    { icon: Award, label: t.hero.badgeLicensed },
  ];

  return (
    <section
      id="hero-section"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-ink-950 pb-20 pt-28 selection:bg-accent selection:text-ink-950 sm:pt-36 lg:pb-28"
    >
      {/* Latar: grid halus yang pudar + satu sumber cahaya lembut */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_30%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[480px] w-[480px] rounded-full bg-accent/[0.06] blur-[120px]"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Kiri: mesej + tindakan */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.02] py-1.5 pl-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="flex items-center gap-2 text-emerald-300">
              <LiveDot />
              {t.hero.statusLive}
            </span>
            <span className="h-3 w-px bg-white/10" aria-hidden />
            <span className="text-zinc-400">{t.hero.ecosystem}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-7 font-display text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem]"
          >
            <span className="block">{t.hero.headline1}</span>
            <span className="block text-accent">
              {t.hero.headline2} {t.hero.headline3}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {t.hero.description}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              id="hero-cta-malaysia"
              href="https://t.me/OWLfxPublicChannel"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-ink-950
                transition-[background-color,transform] duration-200 hover:bg-accent-hover active:scale-[0.98]
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
            >
              <span aria-hidden>🇲🇾</span>
              {t.hero.btnMalaysia}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>

            <a
              id="hero-cta-indonesia"
              href="/id/register"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/[0.12] bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white
                transition-[border-color,background-color,transform] duration-200 hover:border-white/25 hover:bg-white/[0.06] active:scale-[0.98]
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
            >
              <span aria-hidden>🇮🇩</span>
              {t.hero.btnIndonesia}
              <ArrowRight
                className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>

            <button
              id="hero-cta-algo-preview"
              type="button"
              onClick={onExploreAlgo}
              className="group inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-zinc-400
                transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              <Cpu
                className="h-4 w-4 transition-colors group-hover:text-accent"
                aria-hidden
              />
              <span className="underline decoration-white/20 underline-offset-4 group-hover:decoration-accent">
                {t.hero.btnAlgoPreview}
              </span>
            </button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[0.06] pt-6">
            {trustBadges.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-sm text-zinc-400"
              >
                <Icon className="h-4 w-4 text-zinc-500" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Kanan: metrik bento */}
        <div
          id="hero-metrics-ticker-bar"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:col-span-6"
        >
          <BentoCard className="col-span-2">
            <div className="flex items-start justify-between gap-4">
              <CardLabel icon={Users}>{t.hero.statTraders}</CardLabel>
              <span className="rounded-md border border-white/[0.08] px-2 py-0.5 font-mono text-[10px] tracking-wider text-zinc-400">
                MY · ID
              </span>
            </div>
            <p
              className="mt-5 font-mono text-4xl font-medium tabular-nums tracking-tight text-white sm:text-5xl"
              aria-live="polite"
            >
              {traderCount.toLocaleString()}
            </p>
            <p className="mt-1.5 text-sm text-zinc-500">
              {t.hero.statTradersSub}
            </p>
            <div className="mt-auto pt-6">
              <Sparkline data={TRADER_TREND} />
            </div>
          </BentoCard>

          <BentoCard className="col-span-1">
            <CardLabel icon={BarChart3}>{t.hero.statWinrate}</CardLabel>
            <p className="mt-5 font-mono text-3xl font-medium tabular-nums tracking-tight text-white sm:text-4xl">
              84.2<span className="text-zinc-500">%</span>
            </p>
            <p className="mt-1.5 text-sm text-zinc-500">
              {t.hero.statWinrateSub}
            </p>
            <div className="mt-auto pt-6">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div className="h-full w-[84.2%] rounded-full bg-emerald-400" />
              </div>
            </div>
          </BentoCard>

          <BentoCard className="col-span-1">
            <CardLabel icon={MapPin}>Jelajah</CardLabel>
            <p className="mt-5 font-mono text-3xl font-medium tabular-nums tracking-tight text-white sm:text-4xl">
              14
            </p>
            <p className="mt-1.5 text-sm text-zinc-500">
              Negeri · Ekspedisi Jelajah Kebangsaan
            </p>
          </BentoCard>

          <BentoCard className="col-span-2">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <CardLabel icon={TrendingUp}>{t.hero.statVolume}</CardLabel>
                <p className="mt-5 font-mono text-3xl font-medium tabular-nums tracking-tight text-white sm:text-4xl">
                  $18.4M<span className="text-accent">+</span>
                </p>
                <p className="mt-1.5 text-sm text-zinc-500">
                  {t.hero.statVolumeSub}
                </p>
              </div>
              <div className="w-full sm:w-44">
                <MiniBars data={VOLUME_BARS} />
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
};
