import type { Metadata } from "next";
import HeroDecoration from "@/components/home/HeroDecoration";
import ArticleCard from "@/components/insights/ArticleCard";
import { articles } from "@/content/insights";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Articles on productivity, leadership and workplace culture, adapted from the books of Karislab founder Elijah Sinyinza.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <section aria-labelledby="insights-heading" className="relative isolate overflow-hidden bg-navy text-white">
        <HeroDecoration tone="dark" />
        <div className="page-container py-14 md:py-20">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-sky md:text-[13px]">
            <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-cyan" />
            Insights
          </p>
          <h1
            id="insights-heading"
            className="text-white mt-5 max-w-[720px] text-[36px] font-bold leading-[1.12] tracking-[-0.06rem] text-balance md:mt-6 md:text-5xl md:leading-[1.08]"
          >
            Ideas on time, leadership and culture.
          </h1>
          <p className="mt-5 max-w-[620px] text-base leading-[1.6] text-white/85 md:mt-6 md:text-lg">
            Articles adapted from the books of our founder, Elijah Sinyinza, exploring the principles
            behind Karislab&apos;s work.
          </p>
        </div>
      </section>

      <section aria-label="Articles" className="bg-white">
        <div className="page-container py-16 md:py-20">
          <ul className="grid gap-6 lg:grid-cols-3">
            {articles.map((article) => (
              <li key={article.slug}>
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
