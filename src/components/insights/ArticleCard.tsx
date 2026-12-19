import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BookCover from "@/components/insights/BookCover";
import { readingMinutes, type Article } from "@/content/insights";

/** Card linking to one Insights article. Used on the Insights page and the homepage. */
export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="group flex h-full flex-col rounded-[16px] border border-line bg-white p-6 transition-colors hover:border-action-accent md:p-7"
    >
      <span className="inline-flex w-fit rounded-full bg-sky px-3 py-1 text-xs font-semibold text-navy">
        {article.topic}
      </span>
      <span className="mt-4 block text-xl font-bold leading-snug tracking-[-0.01em] text-navy">
        {article.title}
      </span>
      <span className="mt-3 block flex-1 text-[15px] leading-[1.6]">{article.summary}</span>
      <span className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <BookCover book={article.book} className="w-11" compact />
        <span className="min-w-0 flex-1 text-[13px] leading-snug">
          From <cite className="font-semibold not-italic text-navy">{article.book.title}</cite>
          <span className="block">{readingMinutes(article)} min read</span>
        </span>
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ice text-action transition-colors group-hover:bg-action group-hover:text-white"
        >
          <ArrowRight size={16} strokeWidth={2.25} />
        </span>
      </span>
    </Link>
  );
}
