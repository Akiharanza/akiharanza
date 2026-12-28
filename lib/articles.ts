import { neon } from "@neondatabase/serverless";

export type Article = { id: number; title: string | null; content: string; date: string }; // date is YYYY-MM-DD

export const PAGE_SIZE = 5;

export function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. See docs/SETUP.md.");
  return neon(url);
}

/** Newest first. Fetches one extra row to know whether there are any more. */
export async function articlesFrom(offset: number): Promise<{ articles: Article[]; more: boolean }> {
  const rows = (await db()`
    select id::int as id, to_jsonb(a) ->> 'title' as title, content, to_char(published_on, 'YYYY-MM-DD') as date
    from articles a
    order by published_on desc, id desc
    limit ${PAGE_SIZE + 1} offset ${offset}`) as Article[];
  return { articles: rows.slice(0, PAGE_SIZE), more: rows.length > PAGE_SIZE };
}

export async function article(id: number): Promise<Article | null> {
  const rows = (await db()`
    select id::int as id, to_jsonb(a) ->> 'title' as title, content, to_char(published_on, 'YYYY-MM-DD') as date
    from articles a where id = ${id}`) as Article[];
  return rows[0] ?? null;
}

/** Every article's title and date, for the list on the write page. */
export async function articleIndex(): Promise<{ id: number; title: string; date: string }[]> {
  return (await db()`
    select id::int as id, coalesce(title, left(content, 60)) as title, to_char(published_on, 'YYYY-MM-DD') as date
    from articles
    order by published_on desc, id desc`) as { id: number; title: string; date: string }[];
}
