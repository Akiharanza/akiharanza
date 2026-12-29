import { ArticleList } from "@/app/article-list";
import { articlesFrom } from "@/lib/articles";

// Read from the database on each visit, so a new article shows up straight away.
export const dynamic = "force-dynamic";

export default async function Home() {
  const { articles, more } = await articlesFrom(0);
  if (articles.length === 0) return <p className="py-10 text-muted md:pl-[290px]">Nothing written yet.</p>;
  return <ArticleList first={articles} hasMore={more} />;
}
