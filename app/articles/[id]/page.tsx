import { notFound } from "next/navigation";
import { ArticleView } from "@/app/article-view";
import { article } from "@/lib/articles";

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = /^\d{1,9}$/.test(id) ? await article(Number(id)) : null;
  if (!found) notFound();
  return <ArticleView article={found} />;
}
