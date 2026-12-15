import { useId, type ElementType, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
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

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

type Translations = ReturnType<typeof useLanguage>["t"];

interface ShowcaseItem {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  cta: string;
  href: string;
  icon: ElementType;
  /** Grid placement classes for the bento layout. */
  layout?: string;
}

/* -------------------------------------------------------------------------- */
/*  Content                                                                   */
/* -------------------------------------------------------------------------- */

const getShowcaseItems = (nav: Translations["nav"]): ShowcaseItem[] => [
  {
    id: "algo",
    title: nav.owlAlgo,
    eyebrow: "Teknologi Dagangan",
    description:
      "Alat dagangan algoritma yang dibina untuk ketepatan dan konsistensi — strategi dilaksanakan mengikut peraturan, bukan emosi.",
    cta: "Terokai OwlAlgo",
    href: "/owlalgo",
    icon: Cpu,
    layout: "md:col-span-2 lg:row-span-2",
  },
  {
    id: "about",
    title: nav.about,
    eyebrow: "Siapa Kami",
    description:
      "Falsafah dan komitmen kami terhadap kecemerlangan dalam dunia kewangan.",
    cta: "Ketahui lanjut",
    href: "/about-us",
    icon: Info,
  },
  {
    id: "education",
    title: nav.education,
    eyebrow: "Akademi",
    description:
      "Kurikulum berstruktur dari asas hingga lanjutan untuk menguasai pasaran.",
    cta: "Mula belajar",
    href: "/education",
    icon: GraduationCap,
  },
  {
    id: "ib-development",
    title: nav.ibDevelopment,
    eyebrow: "Rakan Kongsi",
    description:
      "Sertai rangkaian rakan kongsi kami di Malaysia dan Indonesia untuk pertumbuhan yang mampan.",
    cta: "Sertai program IB",
    href: "/ib-development",
    icon: Users,
  },
  {
    id: "group-support",
    title: nav.groupSupport,
    eyebrow: "Komuniti VIP",
    description:
      "Isyarat VIP eksklusif dan komuniti khusus untuk trader yang serius.",
    cta: "Sertai komuniti",
    href: "/group-support",
    icon: Shield,
  },
  {
    id: "roadtour",
    title: nav.roadtour,
    eyebrow: "Jelajah",
    description:
      "Imbas kembali perjalanan kami ke 14 negeri — berkongsi ilmu dan peluang.",
    cta: "Lihat galeri",
    href: "/roadtour",
    icon: Map,
    layout: "md:col-span-2 lg:col-span-1",
  },
];

const STATS = [
  { value: "14", label: "Negeri dijelajah" },
  { value: "2", label: "Negara — MY & ID" },
  { value: "6", label: "Bahagian, satu ekosistem" },
];

/** Normalised price series (0–100) for the OwlAlgo feature chart. */
const CHART_SERIES = [
  38, 44, 41, 49, 46, 55, 51, 58, 54, 63, 60, 66, 62, 71, 68, 76, 73, 82,
];

/* -------------------------------------------------------------------------- */
/*  Primitives                                                                */
/* -------------------------------------------------------------------------- */

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300/80">
      <span className="h-px w-6 bg-amber-300/60" aria-hidden="true" />
      {children}
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/*  Feature chart                                                             */
/* -------------------------------------------------------------------------- */

const CHART_W = 600;
const CHART_H = 200;

function buildChartPaths(series: number[]) {
  const min = Math.min(...series) - 6;
  const max = Math.max(...series) + 6;
  const step = CHART_W / (series.length - 1);

  const points = series.map((v, i) => {
    const x = i * step;
    const y = CHART_H - ((v - min) / (max - min)) * CHART_H;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const line = `M${points.join(" L")}`;
  const area = `${line} L${CHART_W},${CHART_H} L0,${CHART_H} Z`;
  return { line, area };
}

const CHART_PATHS = buildChartPaths(CHART_SERIES);

function AlgoChart() {
  const reduce = useReducedMotion();
  const gradientId = useId();

  return (
    <div
      className="relative h-40 w-full sm:h-48 lg:h-full lg:min-h-[180px]"
      aria-hidden="true"
    >
      {/* Horizontal guides */}
      <div className="absolute inset-0 flex flex-col justify-between">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-px w-full bg-white/[0.05]" />
        ))}
      </div>

      <svg
        viewBox={`0 0 ${CHART_W} ${CHART_H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FCD34D" stopOpacity="0" />
          </linearGradient>
        </defs>

        <motion.path
          d={CHART_PATHS.area}
          fill={`url(#${gradientId})`}
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
        />
        <motion.path
          d={CHART_PATHS.line}
          fill="none"
          stroke="#FCD34D"
          strokeWidth={1.5}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cards                                                                     */
/* -------------------------------------------------------------------------- */

const cardBase =
  "group relative flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] " +
  "transition-colors duration-300 hover:border-amber-300/25 hover:bg-white/[0.035] " +
  "outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06090F]";

function CardIcon({ icon: Icon }: { icon: ElementType }) {
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-amber-300 transition-colors duration-300 group-hover:border-amber-300/30">
      <Icon
        className="h-[18px] w-[18px]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </span>
  );
}

function CardLink({ label }: { label: string }) {
  return (
    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors duration-300 group-hover:text-amber-200">
      {label}
      <ArrowRight
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </span>
  );
}

function FeatureCard({ item }: { item: ShowcaseItem }) {
  return (
    <Link to={item.href} className={`${cardBase} overflow-hidden`}>
      {/* Soft gold wash in the corner */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-300/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <CardIcon icon={item.icon} />
          <span className="rounded-full border border-amber-300/20 bg-amber-300/[0.06] px-3 py-1 text-[11px] font-medium text-amber-200/90">
            {item.eyebrow}
          </span>
        </div>

        <div className="max-w-md">
          <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {item.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
            {item.description}
          </p>
        </div>
      </div>

      <div className="relative flex-1 px-6 sm:px-8">
        <AlgoChart />
      </div>

      <div className="relative flex items-center justify-between border-t border-white/[0.06] px-6 py-5 sm:px-8">
        <span className="text-sm font-medium text-slate-200 transition-colors duration-300 group-hover:text-amber-200">
          {item.cta}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-300 text-slate-950 transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function ShowcaseCard({ item, index }: { item: ShowcaseItem; index: number }) {
  return (
    <Link to={item.href} className={`${cardBase} p-6 sm:p-7`}>
      <div className="flex items-start justify-between">
        <CardIcon icon={item.icon} />
        <span className="font-mono text-xs text-slate-600">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-8 flex flex-1 flex-col">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
          {item.eyebrow}
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {item.description}
        </p>
        <div className="mt-auto">
          <CardLink label={item.cta} />
        </div>
      </div>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sections                                                                  */
/* -------------------------------------------------------------------------- */

function ShowcaseHeader({ title }: { title: string }) {
  const words = title.trim().split(/\s+/);
  const highlight = words.length > 1 ? words.pop() : undefined;

  return (
    <Reveal className="grid gap-10 border-b border-white/[0.06] pb-12 lg:grid-cols-12 lg:gap-16 lg:pb-16">
      <div className="lg:col-span-7">
        <Eyebrow>Ekosistem OWLFX</Eyebrow>
        <h2
          id="showcase-heading"
          className="mt-5 text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white text-balance"
        >
          {words.join(" ")}{" "}
          {highlight && <span className="text-amber-300">{highlight}</span>}
        </h2>
      </div>

      <div className="flex flex-col justify-end gap-8 lg:col-span-5">
        <p className="text-base leading-relaxed text-slate-400 text-pretty">
          Dari pendidikan hingga teknologi dagangan, setiap bahagian OWLFX
          dibina untuk menyokong perjalanan anda sebagai trader. Pilih titik
          mula anda.
        </p>

        <dl className="grid grid-cols-3 divide-x divide-white/[0.06]">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-4 first:pl-0 last:pr-0">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight text-white">
                {stat.value}
              </dd>
              <dd className="mt-1 text-xs leading-snug text-slate-500">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

function ContactBand({ title }: { title: string }) {
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-2xl border border-amber-300/15 bg-gradient-to-br from-amber-300/[0.07] via-white/[0.02] to-transparent px-6 py-10 sm:px-10 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="flex items-center gap-2 text-sm font-medium text-amber-200/90">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {title}
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl text-balance">
              Ada soalan? Bercakap terus dengan pasukan kami.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Untuk sokongan, pertanyaan atau kerjasama — kami sedia membantu.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors duration-300 hover:bg-amber-200 outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06090F]"
          >
            Hubungi Kami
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

  const [feature, ...items] = getShowcaseItems(t.nav);
  const title = t.hero.ecosystem || "Ekosistem Trader";

  const scrollToShowcase = () => {
    document.getElementById("showcase")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <main className="flex flex-col bg-[#06090F] selection:bg-amber-300 selection:text-slate-950">
      <HeroSection onExploreAlgo={scrollToShowcase} />

      <section
        id="showcase"
        aria-labelledby="showcase-heading"
        className="relative isolate scroll-mt-20 overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
      >
        {/* Single, restrained light source */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(252,211,77,0.06),transparent)]"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl">
          <ShowcaseHeader title={title} />

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
            <Reveal className={feature.layout}>
              <FeatureCard item={feature} />
            </Reveal>

            {items.map((item, i) => (
              <Reveal
                key={item.id}
                className={item.layout}
                delay={(i % 3) * 0.06}
              >
                <ShowcaseCard item={item} index={i + 1} />
              </Reveal>
            ))}
          </div>

          <div className="mt-4 lg:mt-5">
            <ContactBand title={t.nav.community} />
          </div>
        </div>
      </section>
    </main>
  );
}
