import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const buttonBase =
  "inline-flex w-full items-center justify-center gap-2 rounded-button border px-6 py-3.5 text-[15px] font-semibold transition-colors focus-visible:outline-white sm:w-auto";

/**
 * One fixed, full-width navy banner. Deliberately not a rotating slider: visitors rarely see
 * slides after the first, and auto-moving content needs pause controls (WCAG 2.2.2).
 */
export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-navy text-white">
      <HeroNetwork />

      <div className="page-container py-20 md:py-28 xl:py-32">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-sky md:text-[13px]">
          <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-teal" />
          Technology · Intelligence · Impact
        </p>

        <h1
          id="hero-heading"
          className="mt-5 max-w-[720px] text-[40px] font-bold leading-[1.1] tracking-[-0.06rem] text-balance text-white md:mt-6 md:text-[56px] md:leading-[1.06] xl:text-[64px] xl:tracking-headline"
        >
          Building intelligent solutions for a changing world.
        </h1>

        <p className="mt-6 max-w-[580px] text-base leading-[1.65] text-white/85 md:text-lg">
          We bring together technology, data and human insight to solve meaningful problems and
          create lasting value.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-10">
          <Link href="/solutions" className={`${buttonBase} border-white bg-white text-navy hover:bg-sky`}>
            Explore our solutions
            <ArrowUpRight size={18} strokeWidth={2.25} aria-hidden="true" />
          </Link>
          <Link href="/about" className={`${buttonBase} border-white/40 text-white hover:bg-white/10`}>
            Who we are
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Connected lines and nodes on the right of the banner. Purely decorative. */
function HeroNetwork() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      viewBox="0 0 1440 640"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <defs>
        <radialGradient id="hero-glow" cx="78%" cy="40%" r="55%">
          <stop offset="0" stopColor="#078dbf" stopOpacity="0.35" />
          <stop offset="1" stopColor="#07345b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="640" fill="url(#hero-glow)" />
      <g stroke="#078dbf" strokeOpacity="0.35" strokeWidth="1.25">
        <path d="M-40 560 C 300 470, 520 660, 820 580 S 1260 330, 1500 390" />
        <path d="M640 -20 C 860 150, 1060 70, 1190 210 S 1380 430, 1500 400" />
      </g>
      <g className="max-md:hidden" stroke="#00b89c" strokeOpacity="0.45" strokeWidth="1.25">
        <path d="M900 120 L1060 210 L1240 150 L1360 290" />
        <path d="M1060 210 L1130 370 L1310 430" />
        <path d="M1240 150 L1310 430" />
      </g>
      <g className="max-md:hidden" fill="#00b89c">
        <circle cx="900" cy="120" r="5" fillOpacity="0.7" />
        <circle cx="1060" cy="210" r="7" fillOpacity="0.85" />
        <circle cx="1240" cy="150" r="5" fillOpacity="0.7" />
        <circle cx="1360" cy="290" r="5" fillOpacity="0.7" />
        <circle cx="1130" cy="370" r="5" fillOpacity="0.7" />
        <circle cx="1310" cy="430" r="7" fillOpacity="0.85" />
      </g>
    </svg>
  );
}
