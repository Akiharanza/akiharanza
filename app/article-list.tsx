"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArticleView } from "@/app/article-view";
import type { Article } from "@/lib/articles";

// Shows what the server sent, then loads more as you get near the bottom.
export function ArticleList({ first, hasMore }: { first: Article[]; hasMore: boolean }) {
  const [articles, setArticles] = useState(first);
  const [more, setMore] = useState(hasMore);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  const marker = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    setFailed(false);
    try {
      const res = await fetch(`/api/articles?offset=${articles.length}`);
      if (!res.ok) throw new Error();
      const next = (await res.json()) as { articles: Article[]; more: boolean };
      // Publishing something while you read shifts the pages, so drop any repeats.
      setArticles((now) => [...now, ...next.articles.filter((a) => !now.some((b) => b.id === a.id))]);
      setMore(next.more);
    } catch {
      setFailed(true);
    } finally {
      busy.current = false;
    }
  }, [articles.length]);

  useEffect(() => {
    if (!more || failed || !marker.current) return;
    const observer = new IntersectionObserver((entries) => entries[0].isIntersecting && load(), { rootMargin: "600px" });
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, [more, failed, load]);

  return (
    <>
      {articles.map((a) => (
        <ArticleView key={a.id} article={a} />
      ))}
      {more && (
        <div ref={marker} className="py-6 text-center text-sm text-muted">
          {failed ? (
            <button type="button" onClick={load} className="underline">
              Couldn&apos;t load more. Try Again
            </button>
          ) : (
            "Loading…"
          )}
        </div>
      )}
    </>
  );
}
