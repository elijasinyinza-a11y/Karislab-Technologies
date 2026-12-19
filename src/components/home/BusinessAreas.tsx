"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Briefcase, type LucideIcon } from "lucide-react";
import { practices } from "@/lib/consulting";
import { solutionGroups, statusLabel, type PlatformStatus } from "@/lib/solutions";

type Item = {
  id: string;
  name: string;
  mark?: string;
  tagline: string;
  text: string;
  status?: PlatformStatus;
  /** Omitted for products still in development, which get no call to action. */
  href?: string;
};

type Area = {
  id: string;
  title: string;
  summary: string;
  Icon: LucideIcon;
  tileClass: string;
  items: Item[];
  more: { label: string; href: string };
};

const areas: Area[] = [
  ...solutionGroups.map((group) => {
    const platforms = group.families ? group.families.flatMap((f) => f.platforms) : (group.platforms ?? []);
    return {
      id: group.id,
      title: group.title,
      summary: group.summary,
      Icon: group.Icon,
      tileClass: group.tileClass,
      items: platforms.map((p) => ({
        id: p.id,
        name: p.name,
        mark: p.mark,
        tagline: p.tagline,
        text: p.description,
        status: p.status,
        href: p.status === "in-development" ? undefined : `/solutions#${p.id}`,
      })),
      more: { label: `All ${group.title.toLowerCase()}`, href: `/solutions#${group.id}` },
    };
  }),
  {
    id: "consulting",
    title: "Consulting",
    summary: "Practical advisory work in strategy, organisation design and water utility performance.",
    Icon: Briefcase,
    tileClass: "bg-action",
    items: practices.map((p) => ({
      id: p.id,
      name: p.title,
      tagline: p.summary,
      text: p.services.map((s) => s.name).join(" · "),
      href: `/consulting#${p.id}`,
    })),
    more: { label: "All consulting services", href: "/consulting" },
  },
];

const eyebrow =
  "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-action md:text-[13px]";

/**
 * Business areas as tabs on tablet and desktop (WAI-ARIA tabs pattern: arrow keys, Home and End),
 * and as stacked sections on phones, where tabs are hard to use.
 */
export default function BusinessAreas() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = areas.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="areas-heading" className="bg-ice">
      <div className="page-container py-16 md:py-24">
        <p className={eyebrow}>
          <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-cyan" />
          What we do
        </p>
        <h2
          id="areas-heading"
          className="mt-4 max-w-[640px] text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-balance md:text-[36px]"
        >
          Our business areas
        </h2>

        {/* Tablet and desktop: tabs */}
        <div className="mt-10 hidden md:block">
          <div role="tablist" aria-label="Business areas" className="flex gap-2 border-b border-line">
            {areas.map(({ id, title, Icon }, index) => {
              const selected = index === active;
              return (
                <button
                  key={id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={onKeyDown}
                  className={`-mb-px inline-flex items-center gap-2.5 border-b-[3px] px-4 py-3.5 text-[15px] font-semibold transition-colors xl:px-5 ${
                    selected ? "border-action text-navy" : "border-transparent text-body hover:text-navy"
                  }`}
                >
                  <Icon size={18} strokeWidth={2} aria-hidden="true" className={selected ? "text-action" : ""} />
                  {title}
                </button>
              );
            })}
          </div>

          {areas.map((area, index) => (
            <div
              key={area.id}
              role="tabpanel"
              id={`panel-${area.id}`}
              aria-labelledby={`tab-${area.id}`}
              tabIndex={0}
              hidden={index !== active}
              className="pt-10"
            >
              <AreaPanel area={area} />
            </div>
          ))}
        </div>

        {/* Phones: stacked */}
        <div className="mt-10 space-y-12 md:hidden">
          {areas.map((area) => (
            <div key={area.id}>
              <h3 className="flex items-center gap-3 text-xl font-bold">
                <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-white ${area.tileClass}`}>
                  <area.Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                {area.title}
              </h3>
              <div className="mt-5">
                <AreaPanel area={area} headingLevel="h4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AreaPanel({ area, headingLevel = "h3" }: { area: Area; headingLevel?: "h3" | "h4" }) {
  const Heading = headingLevel;
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
      <div>
        <p className="text-lg leading-[1.6] font-medium text-navy md:text-xl">{area.summary}</p>
        <Link
          href={area.more.href}
          className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-action transition-colors hover:text-action-hover"
        >
          {area.more.label}
          <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
        </Link>
      </div>

      <ul className={`grid gap-5 ${area.items.length > 1 ? "sm:grid-cols-2" : ""} ${area.items.length > 2 ? "xl:grid-cols-3" : ""}`}>
        {area.items.map((item) => (
          <li key={item.id} className="flex flex-col rounded-[16px] border border-line bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Heading className="text-lg font-bold tracking-[-0.01em] text-navy">
                {item.name}
                {item.mark && <sup className="ml-0.5 text-[0.55em] font-semibold">{item.mark}</sup>}
              </Heading>
              {item.status && (
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold text-navy ${
                    item.status === "pilot" ? "bg-cyan/15" : "bg-sky"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${item.status === "pilot" ? "bg-cyan" : "bg-action-accent"}`}
                  />
                  {statusLabel[item.status]}
                </span>
              )}
            </div>
            <p className="mt-2 text-[15px] font-semibold leading-snug text-navy">{item.tagline}</p>
            <p className="mt-2 flex-1 text-[15px] leading-[1.6]">{item.text}</p>
            {item.href && (
              <Link
                href={item.href}
                className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-action transition-colors hover:text-action-hover"
              >
                Learn more<span className="sr-only"> about {item.name}</span>
                <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
