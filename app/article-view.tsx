import Link from "next/link";
import { ArticleBody } from "@/app/article-body";
import type { Article } from "@/lib/articles";
import { site } from "@/lib/site";

const format = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function ArticleView({ article }: { article: Article }) {
  const date = <time dateTime={article.date}>{format.format(new Date(article.date))}</time>;
  return (
    <article className="border-b border-rule py-10 last:border-b-0 md:grid md:grid-cols-[250px_minmax(0,1fr)] md:gap-x-10 md:py-16">
      {/* The column is as tall as the article, so the title can stay in view until the article ends. */}
      <div>
        <div className="mb-6 md:sticky md:top-8 md:mb-0">
          {article.title && (
            <>
              <h2 className="text-[22px] leading-snug font-bold break-words">
                <Link href={`/articles/${article.id}`}>{article.title}</Link>
              </h2>
              <hr className="my-2 w-5 border-rule" />
            </>
          )}
          <p className="text-[13px]">
            <Link href={`/articles/${article.id}`} className="hover:underline">
              {date}
            </Link>{" "}
            by {site.author}
          </p>
        </div>
      </div>
      <ArticleBody content={article.content} />
    </article>
  );
}
