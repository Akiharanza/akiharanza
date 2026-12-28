"use client";

import { useState, useSyncExternalStore, useTransition, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArticleBody } from "@/app/article-body";
import { saveArticle } from "@/app/write/actions";
import type { Article } from "@/lib/articles";

type Fields = { title: string; date: string; content: string };

const DRAFT = "write-draft";
const field = "w-full rounded border border-rule bg-paper px-3 py-2 text-base";

// An unfinished new article is kept in this browser, so closing the tab doesn't lose it.
function readDraft(): Partial<Fields> {
  try {
    return JSON.parse(localStorage.getItem(DRAFT) ?? "{}");
  } catch {
    return {};
  }
}
function keepDraft(value: Fields | null) {
  try {
    if (value) localStorage.setItem(DRAFT, JSON.stringify(value));
    else localStorage.removeItem(DRAFT);
  } catch {
    // Storage can be unavailable, for example in private browsing.
  }
}
const never = () => () => {};

export function Editor({ article, today }: { article: Article | null; today: string }) {
  // The draft lives in the browser, so wait until we're there before building the form.
  const inBrowser = useSyncExternalStore(never, () => true, () => false);
  if (!inBrowser) return <p className="text-muted">Loading…</p>;
  return <Form article={article} today={today} />;
}

function Form({ article, today }: { article: Article | null; today: string }) {
  const router = useRouter();
  const [values, setValues] = useState<Fields>(() =>
    article
      ? { title: article.title ?? "", date: article.date, content: article.content }
      : { title: "", date: today, content: "", ...readDraft() },
  );
  const [preview, setPreview] = useState(false);
  const [message, setMessage] = useState<{ text: string; id?: number } | null>(null);
  const [saving, startSaving] = useTransition();

  function change(part: Partial<Fields>) {
    const next = { ...values, ...part };
    setValues(next);
    setMessage(null);
    if (!article) keepDraft(next);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    startSaving(async () => {
      const result = await saveArticle({ id: article?.id ?? null, ...values });
      if (!result.ok) return setMessage({ text: `⚠ ${result.message}` });
      if (!article) {
        keepDraft(null);
        setValues({ title: "", date: today, content: "" });
        setPreview(false);
      }
      setMessage({ text: article ? "✓ Saved." : "✓ Published.", id: result.id });
      router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm">
        Title
        <input className={field} value={values.title} onChange={(e) => change({ title: e.target.value })} maxLength={200} required />
      </label>
      <label className="flex w-52 flex-col gap-1 text-sm">
        Publish Date
        <input type="date" className={field} value={values.date} onChange={(e) => change({ date: e.target.value })} required />
      </label>
      <div className="flex gap-4 text-sm">
        <button type="button" aria-pressed={!preview} onClick={() => setPreview(false)} className={preview ? "text-muted" : "font-bold underline"}>
          Write
        </button>
        <button type="button" aria-pressed={preview} onClick={() => setPreview(true)} className={preview ? "font-bold underline" : "text-muted"}>
          Preview
        </button>
      </div>
      {preview ? (
        <div className="min-h-96 rounded border border-rule p-4">
          <ArticleBody content={values.content || "Nothing to preview yet."} />
        </div>
      ) : (
        <textarea
          aria-label="Article text"
          className={`${field} min-h-96 font-serif leading-relaxed`}
          value={values.content}
          onChange={(e) => change({ content: e.target.value })}
        />
      )}
      <p className="text-xs text-muted">## Heading · **bold** · *italic* · [link text](https://…) · - list item</p>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={saving} className="rounded bg-ink px-5 py-2 text-sm font-bold text-paper disabled:opacity-60">
          {saving ? "Saving…" : article ? "Save Changes" : "Publish"}
        </button>
        {article && (
          <Link href="/write" className="text-sm underline">
            Write A New One
          </Link>
        )}
        {message && (
          <p role="status" className="text-sm">
            {message.text}{" "}
            {message.id && (
              <Link href={`/articles/${message.id}`} className="underline">
                View It
              </Link>
            )}
          </p>
        )}
      </div>
    </form>
  );
}
