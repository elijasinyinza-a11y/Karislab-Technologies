"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { heroSlides } from "@/lib/heroSlides";

const ROTATE_MS = 7000;

const buttonBase =
  "inline-flex w-full items-center justify-center gap-2 rounded-button border px-6 py-3.5 text-[15px] font-semibold transition-colors focus-visible:outline-white sm:w-auto";
const controlButton =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/15 focus-visible:outline-white";

/**
 * Homepage banner as an image slider, built to the WAI-ARIA carousel pattern and WCAG 2.2.2:
 * a pause button, previous/next and slide buttons, rotation that stops while the pointer or
 * keyboard focus is on the banner, and no automatic rotation for people who ask for reduced motion.
 * Slides fade rather than slide, and hidden slides can't be reached with the keyboard.
 */
export default function Hero() {
  const count = heroSlides.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const rotating = playing && !hovered && !focused && !reducedMotion && count > 1;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % count), ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [rotating, active, count]);

  const go = useCallback((index: number) => setActive((index + count) % count), [count]);

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate overflow-hidden bg-navy text-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div aria-live={rotating ? "off" : "polite"} className="grid [grid-template-areas:'stack']">
        {heroSlides.map((slide, index) => {
          const current = index === active;
          const Heading = index === 0 ? "h1" : "h2";
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
              aria-hidden={!current}
              inert={!current}
              className={`relative isolate [grid-area:stack] transition-opacity duration-700 ease-out ${
                current ? "z-10 opacity-100" : "z-0 opacity-0"
              }`}
            >
              <Image
                src={slide.image.src}
                alt={slide.image.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="-z-20 object-cover"
              />
              {/* Navy overlay keeps the white text readable on any photo. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-navy/80 md:bg-transparent md:bg-gradient-to-r md:from-navy md:via-navy/85 md:to-navy/30"
              />

              <div className="page-container pt-20 pb-32 md:pt-28 md:pb-36 xl:pt-32 xl:pb-40">
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-sky md:text-[13px]">
                  <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-cyan" />
                  {slide.eyebrow}
                </p>
                <Heading className="mt-5 max-w-[720px] text-[38px] font-bold leading-[1.1] tracking-[-0.06rem] text-balance text-white md:mt-6 md:text-[54px] md:leading-[1.06] xl:text-[62px] xl:tracking-headline">
                  {slide.title}
                </Heading>
                <p className="mt-6 max-w-[580px] text-base leading-[1.65] text-white/90 md:text-lg">{slide.text}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-10">
                  <Link
                    href={slide.primary.href}
                    className={`${buttonBase} border-white bg-white text-navy hover:bg-sky`}
                  >
                    {slide.primary.label}
                    <ArrowUpRight size={18} strokeWidth={2.25} aria-hidden="true" />
                  </Link>
                  {slide.secondary && (
                    <Link
                      href={slide.secondary.href}
                      className={`${buttonBase} border-white/50 text-white hover:bg-white/10`}
                    >
                      {slide.secondary.label}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="page-container flex items-center gap-3 pb-8 md:pb-10">
            <button
              type="button"
              className={controlButton}
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause the slides" : "Play the slides"}
            >
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            </button>
            <button type="button" className={controlButton} onClick={() => go(active - 1)} aria-label="Previous slide">
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className={controlButton} onClick={() => go(active + 1)} aria-label="Next slide">
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <ul className="ml-2 flex items-center gap-1">
              {heroSlides.map((slide, index) => (
                <li key={slide.id}>
                  <button
                    type="button"
                    onClick={() => go(index)}
                    aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
                    aria-current={index === active ? "true" : undefined}
                    className="flex h-10 items-center px-1.5 focus-visible:outline-white"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-1.5 rounded-full transition-all ${
                        index === active ? "w-8 bg-white" : "w-4 bg-white/45"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
