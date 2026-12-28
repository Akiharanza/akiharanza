import Link from "next/link";
import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import type { Article } from "@/lib/articles";

const format = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function ArticleView({ article }: { article: Article }) {
  return (
    <article className="border-b border-rule py-10 last:border-b-0">
      <p className="mb-4 text-sm text-muted">
        <Link href={`/articles/${article.id}`} className="hover:underline">
          <time dateTime={article.date}>{format.format(new Date(article.date))}</time>
        </Link>
      </p>
      {/* HTML typed into an article is shown as text, not run. */}
      <div className="prose">
        <Markdown remarkPlugins={[remarkGfm, remarkBreaks]}>{article.content}</Markdown>
      </div>
    </article>
  );
}
