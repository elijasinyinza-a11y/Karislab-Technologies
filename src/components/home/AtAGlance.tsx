import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { mission } from "@/lib/about";
import { practices } from "@/lib/consulting";
import { solutionGroups } from "@/lib/solutions";

type Branch = { id: string; title: string; href: string; items: string[] };

const platformNames = (groupId: string) => {
  const group = solutionGroups.find((g) => g.id === groupId);
  if (!group) return [];
  const platforms = group.families ? group.families.flatMap((f) => f.platforms) : (group.platforms ?? []);
  return platforms.map((p) => `${p.name}${p.mark ?? ""}`);
};

/** The three parts of Karislab, read from the same content files as the Solutions and Consulting pages. */
const branches: Branch[] = [
  {
    id: "intelligent-platforms",
    title: "Intelligent platforms",
    href: "/solutions#intelligent-platforms",
    items: platformNames("intelligent-platforms"),
  },
  {
    id: "digital-infrastructure",
    title: "Digital infrastructure",
    href: "/solutions#digital-infrastructure",
    items: platformNames("digital-infrastructure"),
  },
  {
    id: "consulting",
    title: "Consulting",
    href: "/consulting",
    items: practices.map((p) => p.title),
  },
];

const eyebrow =
  "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-action md:text-[13px]";

export default function AtAGlance() {
  return (
    <section aria-labelledby="glance-heading" className="bg-white">
      <div className="page-container py-16 md:py-24">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <p className={eyebrow}>
              <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-cyan" />
              Karislab at a glance
            </p>
            <h2
              id="glance-heading"
              className="mt-4 text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-balance md:text-[36px]"
            >
              One company, three ways to help.
            </h2>
          </div>
          <div className="lg:pt-9">
            <p className="text-base leading-[1.7] md:text-lg">{mission}</p>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-action transition-colors hover:text-action-hover"
            >
              Read our story
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Diagram: Karislab at the top, its three areas below. A list, so it reads in order without the lines. */}
        <figure className="mt-12 md:mt-16">
          <figcaption className="sr-only">How Karislab is organised</figcaption>
          <div className="mx-auto flex w-fit items-center gap-3 rounded-full border border-line bg-ice py-2.5 pr-6 pl-3">
            <Image src="/brand/karislab-mark-512.png" alt="" width={36} height={36} className="h-9 w-9" />
            <span className="text-lg font-bold text-navy">Karislab Technologies</span>
          </div>

          <div aria-hidden="true" className="mx-auto h-8 w-px bg-line md:h-10" />
          <div aria-hidden="true" className="mx-[16.667%] hidden h-px bg-line md:block" />

          <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
            {branches.map(({ id, title, href, items }) => (
              <li key={id} className="flex flex-col">
                <div aria-hidden="true" className="mx-auto hidden h-8 w-px bg-line md:block" />
                <Link
                  href={href}
                  className="group flex h-full flex-col rounded-card border border-line bg-white p-6 transition-colors hover:border-action-accent"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-lg font-semibold text-navy">{title}</span>
                    <ArrowRight
                      size={18}
                      strokeWidth={2.25}
                      aria-hidden="true"
                      className="shrink-0 text-action transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="mt-4 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span key={item} className="rounded-full bg-ice px-3 py-1 text-[13px] font-medium text-navy">
                        {item}
                      </span>
                    ))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </section>
  );
}
