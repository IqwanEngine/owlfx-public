import { type ElementType, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  GraduationCap,
  Info,
  Map,
  MessageCircle,
  Shield,
  Users,
} from "lucide-react";
import { HeroSection } from "./HeroSection";
import { useLanguage } from "../context/LanguageContext";
import { VIDEOS } from "../data/links";
import {
  AlgoChart,
  BentoCard,
  LoopVideo,
  Marquee,
  Reveal,
  Section,
} from "./ui";

/* -------------------------------------------------------------------------- */
/*  Content                                                                   */
/* -------------------------------------------------------------------------- */

type CardId = "algo" | "about" | "education" | "ib" | "group" | "roadtour";

interface CardDef {
  id: CardId;
  href: string;
  icon: ElementType;
  /** Grid placement classes for the bento layout. */
  layout?: string;
}

const CARDS: CardDef[] = [
  {
    id: "algo",
    href: "/owlalgo",
    icon: Cpu,
    layout: "md:col-span-2 lg:row-span-2",
  },
  { id: "about", href: "/about-us", icon: Info },
  { id: "education", href: "/education", icon: GraduationCap },
  { id: "ib", href: "/ib-development", icon: Users },
  { id: "group", href: "/group-support", icon: Shield },
  {
    id: "roadtour",
    href: "/roadtour",
    icon: Map,
    layout: "md:col-span-2 lg:col-span-1",
  },
];

const NAV_KEY: Record<CardId, "owlAlgo" | "about" | "education" | "ibDevelopment" | "groupSupport" | "roadtour"> = {
  algo: "owlAlgo",
  about: "about",
  education: "education",
  ib: "ibDevelopment",
  group: "groupSupport",
  roadtour: "roadtour",
};

/* -------------------------------------------------------------------------- */
/*  Primitives                                                                */
/* -------------------------------------------------------------------------- */

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300/80">
      <span className="h-px w-6 bg-amber-300/60" aria-hidden="true" />
      {children}
    </p>
  );
}

function CardIcon({ icon: Icon }: { icon: ElementType }) {
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] text-amber-300 transition-colors duration-300 group-hover:bg-amber-300/10">
      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cards                                                                     */
/* -------------------------------------------------------------------------- */

interface CardText {
  title: string;
  eyebrow: string;
  description: string;
  cta: string;
}

function FeatureCard({
  def,
  text,
  visualLabel,
}: {
  def: CardDef;
  text: CardText;
  visualLabel: string;
}) {
  return (
    <BentoCard
      as={Link}
      to={def.href}
      raised
      className="flex h-full flex-col"
    >
      <div className="relative flex flex-col gap-6 p-6 sm:p-9">
        <div className="flex items-center justify-between">
          <CardIcon icon={def.icon} />
          <span className="rounded-full bg-amber-300/10 px-3 py-1 text-[11px] font-medium text-amber-200/90">
            {text.eyebrow}
          </span>
        </div>

        <div className="max-w-md">
          <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {text.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
            {text.description}
          </p>
        </div>
      </div>

      {/* OwlAlgo showcase slot: loop video, chart as fallback */}
      <div className="relative min-h-[200px] flex-1">
        <LoopVideo
          src={VIDEOS.owlalgoLoop}
          label={visualLabel}
          className="absolute inset-y-0 inset-x-6 rounded-xl sm:inset-x-9"
        >
          <AlgoChart />
        </LoopVideo>
      </div>

      <div className="relative flex items-center justify-between px-6 py-6 sm:px-9">
        <span className="text-sm font-medium text-slate-200 transition-colors duration-300 group-hover:text-amber-200">
          {text.cta}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-300 text-slate-950 transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </BentoCard>
  );
}

function ShowcaseCard({
  def,
  text,
  index,
}: {
  def: CardDef;
  text: CardText;
  index: number;
}) {
  return (
    <BentoCard
      as={Link}
      to={def.href}
      className="flex h-full flex-col p-6 sm:p-8"
    >
      <div className="flex items-start justify-between">
        <CardIcon icon={def.icon} />
        <span className="font-mono text-xs text-slate-600">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-10 flex flex-1 flex-col">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
          {text.eyebrow}
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
          {text.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {text.description}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-medium text-slate-300 transition-colors duration-300 group-hover:text-amber-200">
          {text.cta}
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </BentoCard>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sections                                                                  */
/* -------------------------------------------------------------------------- */

/** Large, low-contrast kinetic typography band built from the real pillars. */
function PillarsBand({ pillars }: { pillars: string[] }) {
  return (
    <div className="py-10 sm:py-14" aria-hidden="false">
      <Marquee duration={70} gap={56} aria-label="OWLFX">
        {pillars.map((label) => (
          <span
            key={label}
            className="flex items-center gap-14 whitespace-nowrap font-display text-4xl font-semibold tracking-[-0.03em] text-white/[0.14] sm:text-6xl lg:text-7xl"
          >
            {label}
            <span className="h-2 w-2 rounded-full bg-accent/60" aria-hidden="true" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

function ShowcaseHeader({ title }: { title: string }) {
  const { t } = useLanguage();
  const words = title.trim().split(/\s+/);
  const highlight = words.length > 1 ? words.pop() : undefined;

  const stats = [
    { value: "14", label: t.home.statNegeri },
    { value: "2", label: t.home.statNegara },
    { value: "6", label: t.home.statBahagian },
  ];

  return (
    <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <Eyebrow>{t.home.showcaseEyebrow}</Eyebrow>
        <h2
          id="showcase-heading"
          className="mt-6 text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white text-balance"
        >
          {words.join(" ")}{" "}
          {highlight && <span className="text-amber-300">{highlight}</span>}
        </h2>
      </div>

      <div className="flex flex-col justify-end gap-10 lg:col-span-5">
        <p className="text-base leading-relaxed text-slate-400 text-pretty">
          {t.home.showcaseDescription}
        </p>

        <dl className="grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd className="text-3xl font-semibold tracking-tight text-white">
                {stat.value}
              </dd>
              <dt className="mt-1 text-xs leading-snug text-slate-500">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

function ContactBand({ title }: { title: string }) {
  const { t } = useLanguage();
  return (
    <Reveal>
      <div className="surface-raised relative overflow-hidden px-7 py-12 sm:px-12 sm:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="flex items-center gap-2 text-sm font-medium text-amber-200/90">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {title}
            </p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-4xl text-balance">
              {t.home.contactTitle}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {t.home.contactDesc}
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-amber-300 px-7 py-3.5 text-sm font-semibold text-slate-950 outline-none transition-colors duration-300 hover:bg-amber-200 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06090F]"
          >
            {t.home.contactCta}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export function HomePage() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  const title = t.hero.ecosystem || "Ekosistem Trader";
  const pillars = [
    t.pillars.negeri,
    t.pillars.ecosystem,
    t.pillars.engine,
    t.pillars.community,
    t.pillars.ib,
  ];

  const textFor = (id: CardId): CardText => ({
    title: t.nav[NAV_KEY[id]],
    ...t.home.cards[id],
  });

  const [featureDef, ...otherDefs] = CARDS;

  const scrollToShowcase = () => {
    document.getElementById("showcase")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="flex flex-col selection:bg-amber-300 selection:text-slate-950">
      <Section tone="gold" padded={false}>
        <HeroSection onExploreAlgo={scrollToShowcase} />
      </Section>

      <Section tone="obsidian" padded={false}>
        <PillarsBand pillars={pillars} />
      </Section>

      <Section
        id="showcase"
        tone="cyan"
        aria-labelledby="showcase-heading"
        className="scroll-mt-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <ShowcaseHeader title={title} />

          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-5">
            <Reveal className={featureDef.layout}>
              <FeatureCard
                def={featureDef}
                text={textFor(featureDef.id)}
                visualLabel={t.home.algoVisualLabel}
              />
            </Reveal>

            {otherDefs.map((def, i) => (
              <Reveal
                key={def.id}
                className={def.layout}
                delay={(i % 3) * 0.07}
              >
                <ShowcaseCard def={def} text={textFor(def.id)} index={i + 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="silver" className="px-4 !pt-0 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ContactBand title={t.nav.community} />
        </div>
      </Section>
    </div>
  );
}
