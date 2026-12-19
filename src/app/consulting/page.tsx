import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import HeroDecoration from "@/components/home/HeroDecoration";
import { approach, engagementHref, practices } from "@/lib/consulting";
import { contactHref } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Consulting",
  description:
    "Karislab consulting in strategic planning, organisation design and process mapping, and non-revenue water management and digital twins for water utilities.",
  alternates: { canonical: "/consulting" },
};

export default function ConsultingPage() {
  return (
    <>
      <section aria-labelledby="consulting-heading" className="relative isolate overflow-hidden bg-navy text-white">
        <HeroDecoration tone="dark" />
        <div className="page-container py-14 md:py-20">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-sky md:text-[13px]">
            <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-cyan" />
            Consulting
          </p>
          <h1
            id="consulting-heading"
            className="text-white mt-5 max-w-[760px] text-[36px] font-bold leading-[1.12] tracking-[-0.06rem] text-balance md:mt-6 md:text-5xl md:leading-[1.08]"
          >
            Practical expertise, applied to your organisation.
          </h1>
          <p className="mt-5 max-w-[640px] text-base leading-[1.6] text-white/85 md:mt-6 md:text-lg">
            The methods behind our platforms, delivered hands-on. We work alongside your team on
            strategy, organisation design and water utility performance, from diagnosis through to
            implementation.
          </p>

          <nav aria-label="Consulting areas" className="mt-8">
            <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {practices.map(({ id, title }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-button border border-white/40 bg-white/10 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-white sm:w-auto"
                  >
                    {title}
                    <ArrowDown size={16} strokeWidth={2.25} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {practices.map(({ id, title, summary, Icon, tileClass, services, related }, index) => (
        <section
          key={id}
          id={id}
          aria-labelledby={`${id}-heading`}
          className={`scroll-mt-4 ${index % 2 === 0 ? "bg-white" : "bg-ice"}`}
        >
          <div className="page-container grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
            <div className="lg:sticky lg:top-8 lg:self-start">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-lg text-white ${tileClass}`}
              >
                <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 id={`${id}-heading`} className="mt-5 text-2xl font-bold tracking-[-0.02em] md:text-[32px]">
                {title}
              </h2>
              <p className="mt-2 max-w-[360px] text-base leading-[1.6] md:text-lg">{summary}</p>

              <Link
                href={engagementHref(id)}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-button bg-action px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-action-hover sm:w-auto"
              >
                Discuss an engagement
                <ArrowUpRight size={16} strokeWidth={2.25} aria-hidden="true" />
              </Link>

              {related && (
                <Link
                  href={related.href}
                  className="mt-5 block w-fit text-[15px] font-semibold text-action hover:text-action-hover"
                >
                  {related.text}
                  <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" className="ml-1.5 inline align-[-3px]" />
                </Link>
              )}
            </div>

            <div className="flex flex-col gap-6">
              {services.map((service) => (
                <article
                  key={service.id}
                  id={service.id}
                  aria-labelledby={`${service.id}-name`}
                  className="scroll-mt-6 rounded-[16px] border border-line bg-white p-6 md:p-8"
                >
                  <h3
                    id={`${service.id}-name`}
                    className="text-xl font-bold tracking-[-0.01em] text-navy md:text-2xl"
                  >
                    {service.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] md:text-base">{service.description}</p>
                  <div className="mt-5 border-t border-line pt-5">
                    <h4 className="text-sm font-semibold text-navy">What you receive</h4>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {service.outcomes.map((item) => (
                        <li key={item} className="flex gap-3 text-[15px] leading-snug">
                          <Check
                            size={18}
                            strokeWidth={2.25}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-action-accent"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section
        aria-labelledby="approach-heading"
        className={practices.length % 2 === 0 ? "bg-white" : "bg-ice"}
      >
        <div className="page-container py-16 md:py-20">
          <h2 id="approach-heading" className="text-2xl font-bold tracking-[-0.02em] md:text-[32px]">
            How we work
          </h2>
          <p className="mt-2 max-w-[620px] text-base leading-[1.6] md:text-lg">
            Every engagement follows the same path, so results last after we leave.
          </p>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, i) => (
              <li key={step.title} className="rounded-card border border-line bg-white p-6">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-sky text-[15px] font-bold text-navy"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        id="consulting-cta"
        title="Have a challenge in mind?"
        text="Tell us what you're facing and we'll suggest where to start."
        primary={{ label: "Talk to us", href: contactHref }}
        secondary={{ label: "Explore our solutions", href: "/solutions" }}
      />
    </>
  );
}
