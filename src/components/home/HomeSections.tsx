import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ArticleCard from "@/components/insights/ArticleCard";
import { articles } from "@/content/insights";
import { founder, principles } from "@/lib/about";

const eyebrow =
  "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-action md:text-[13px]";
const sectionHeading = "mt-4 text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-balance md:text-[36px]";
const textLink =
  "inline-flex items-center gap-2 text-[15px] font-semibold text-action transition-colors hover:text-action-hover";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className={eyebrow}>
      <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-teal" />
      {children}
    </p>
  );
}

/** The four working principles, from the About page content. */
export function HomePrinciples() {
  return (
    <section aria-labelledby="home-principles-heading" className="bg-white">
      <div className="page-container py-16 md:py-24">
        <Eyebrow>How we work</Eyebrow>
        <h2 id="home-principles-heading" className={`${sectionHeading} max-w-[640px]`}>
          Grounded in practice, built step by step.
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {principles.map(({ title, text, Icon }) => (
            <li key={title} className="border-t-[3px] border-action-accent pt-6">
              <Icon size={28} strokeWidth={1.75} aria-hidden="true" className="text-action-accent" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The three newest Insights articles. */
export function LatestInsights() {
  const latest = articles.slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <section aria-labelledby="home-insights-heading" className="bg-ice">
      <div className="page-container py-16 md:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Insights</Eyebrow>
            <h2 id="home-insights-heading" className={sectionHeading}>
              Latest insights
            </h2>
          </div>
          <Link href="/insights" className={textLink}>
            All insights
            <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {latest.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Short founder introduction linking to the About page. */
export function FounderStrip() {
  return (
    <section aria-labelledby="home-founder-heading" className="bg-white">
      <div className="page-container grid items-center gap-10 py-16 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:py-24 lg:gap-16">
        <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[16px] border border-line bg-white md:mx-0">
          <Image
            src={founder.photo}
            alt={`Portrait of ${founder.name}`}
            width={640}
            height={800}
            sizes="(min-width: 768px) 300px, 80vw"
            className="h-auto w-full"
          />
        </div>
        <div>
          <Eyebrow>Our {founder.role.toLowerCase()}</Eyebrow>
          <h2 id="home-founder-heading" className={sectionHeading}>
            {founder.name}
          </h2>
          <p className="mt-5 max-w-[640px] text-base leading-[1.7] md:text-[17px]">{founder.bio[0]}</p>
          <Link href="/about" className={`${textLink} mt-6`}>
            More about Karislab
            <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
