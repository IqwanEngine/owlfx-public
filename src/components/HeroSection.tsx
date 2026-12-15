import React from "react";
import { motion, useReducedMotion, useTransform } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Cpu,
  GraduationCap,
  Globe2,
  MapPin,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { LINKS, STATIC_PAGES } from "../data/links";
import {
  BentoCard,
  OwlAlgoSimulator,
  useScrollProgress,
} from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

const LiveDot: React.FC = () => (
  <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
  </span>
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

/** Staggered line reveal for the headline. */
const Line: React.FC<{
  children: React.ReactNode;
  delay: number;
  className?: string;
  reduce: boolean | null;
}> = ({ children, delay, className = "", reduce }) => (
  <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
    <motion.span
      className="block"
      initial={reduce ? false : { y: "105%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.span>
  </span>
);

interface HeroSectionProps {
  onExploreAlgo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreAlgo }) => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  // Daylight-style scroll choreography: the copy drifts up slowly while the
  // visual panel scales back and lags behind (transform + opacity only).
  const { ref, progress } = useScrollProgress<HTMLElement>([
    "start start",
    "end start",
  ]);
  const copyY = useTransform(progress, [0, 1], [0, -40]);
  const panelY = useTransform(progress, [0, 1], [0, 70]);
  const panelScale = useTransform(progress, [0, 1], [1, 0.94]);
  const panelOpacity = useTransform(progress, [0, 0.9], [1, 0.35]);

  const trustBadges = [
    { icon: ShieldCheck, label: t.hero.badgeLiquidity },
    { icon: Zap, label: t.hero.badgeExecution },
    { icon: Award, label: t.hero.badgeLicensed },
  ];

  const ctaFocus =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950";

  return (
    <section
      ref={ref}
      id="hero-section"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pb-24 pt-28 selection:bg-accent selection:text-ink-950 sm:pt-36 sm:pb-32 lg:pb-40"
    >
      {/* Soft fading grid — the only decorative layer (ambient colour lives in Layout) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_30%,black,transparent)]"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left: message + actions */}
        <motion.div
          className="lg:col-span-6"
          style={reduce ? undefined : { y: copyY }}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-3 rounded-full bg-white/[0.04] py-1.5 pl-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em]"
          >
            <span className="flex items-center gap-2 text-emerald-300">
              <LiveDot />
              {t.hero.statusLive}
            </span>
            <span className="h-3 w-px bg-white/10" aria-hidden />
            <span className="text-zinc-400">{t.hero.ecosystem}</span>
          </motion.div>

          <h1
            id="hero-heading"
            className="mt-8 font-display text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem]"
          >
            <Line delay={0.1} reduce={reduce}>
              {t.hero.headline1}
            </Line>
            <Line delay={0.22} reduce={reduce} className="text-accent">
              {t.hero.headline2} {t.hero.headline3}
            </Line>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
            className="mt-7 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52, ease: EASE }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            {/* Malaysia → official Telegram channel (external, new tab) */}
            <a
              id="hero-cta-malaysia"
              href={LINKS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-ink-950 transition-[background-color,transform] duration-200 hover:bg-accent-hover active:scale-[0.98] focus-visible:ring-accent ${ctaFocus}`}
            >
              <span aria-hidden>🇲🇾</span>
              {t.hero.btnMalaysia}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>

            {/* Register Owl-Algo → static page, plain <a> on purpose */}
            <a
              id="hero-cta-register-algo"
              href={STATIC_PAGES.registerMY}
              className={`group inline-flex items-center justify-center gap-2.5 rounded-xl bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-white/[0.09] active:scale-[0.98] focus-visible:ring-white/40 ${ctaFocus}`}
            >
              <Cpu className="h-4 w-4 text-accent" aria-hidden />
              {t.hero.btnRegisterAlgo}
              <ArrowRight
                className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>

            <button
              id="hero-cta-algo-preview"
              type="button"
              onClick={onExploreAlgo}
              className="group inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-zinc-400 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              <Cpu
                className="h-4 w-4 transition-colors group-hover:text-accent"
                aria-hidden
              />
              <span className="underline decoration-white/20 underline-offset-4 group-hover:decoration-accent">
                {t.hero.btnAlgoPreview}
              </span>
            </button>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-400"
          >
            {trustBadges.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-zinc-500" aria-hidden />
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Right: grounded ecosystem bento */}
        <motion.div
          id="hero-metrics-ticker-bar"
          style={
            reduce
              ? undefined
              : { y: panelY, scale: panelScale, opacity: panelOpacity }
          }
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6"
        >
          {/* OWL ALGO — interactive compact simulator */}
          <BentoCard raised className="col-span-2 flex flex-col">
            <div className="px-5 pt-5 sm:px-6 sm:pt-6">
              <CardLabel icon={Cpu}>{t.hero.cardAlgoLabel}</CardLabel>
            </div>
            <div className="mt-2 min-h-[290px] flex-1 sm:min-h-[330px]">
              <OwlAlgoSimulator variant="compact" defaultTimeframe="M15" />
            </div>
            <div className="p-5 pt-3 sm:p-6 sm:pt-3">
              <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {t.hero.cardAlgoTitle}
              </p>
              <p className="mt-1.5 max-w-sm text-sm text-zinc-400">
                {t.hero.cardAlgoSub}
              </p>
            </div>
          </BentoCard>

          <BentoCard className="col-span-1 flex flex-col p-5 sm:p-6">
            <CardLabel icon={MapPin}>{t.hero.cardRoadLabel}</CardLabel>
            <p className="mt-6 font-mono text-4xl font-medium tabular-nums tracking-tight text-white sm:text-5xl">
              {t.hero.cardRoadValue}
            </p>
            <p className="mt-2 text-sm leading-snug text-zinc-500">
              {t.hero.cardRoadSub}
            </p>
          </BentoCard>

          <BentoCard className="col-span-1 flex flex-col p-5 sm:p-6">
            <CardLabel icon={Globe2}>{t.hero.cardRegionLabel}</CardLabel>
            <p className="mt-6 font-mono text-3xl font-medium tracking-tight text-white sm:text-4xl">
              {t.hero.cardRegionValue}
            </p>
            <p className="mt-2 text-sm leading-snug text-zinc-500">
              {t.hero.cardRegionSub}
            </p>
          </BentoCard>

          <BentoCard className="col-span-2 flex flex-col p-5 sm:p-6">
            <CardLabel icon={GraduationCap}>
              {t.hero.cardCommunityLabel}
            </CardLabel>
            <p className="mt-4 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {t.hero.cardCommunityTitle}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500">
              {t.hero.cardCommunitySub}
            </p>
          </BentoCard>
        </motion.div>
      </div>
    </section>
  );
};
