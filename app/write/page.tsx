import type { Metadata } from "next";
import Link from "next/link";
import { article, articleIndex } from "@/lib/articles";
import { isSetUp, isWriter } from "@/lib/writer";
import { login, logout } from "@/app/write/actions";
import { DeleteButton } from "@/app/write/delete-button";
import { Editor } from "@/app/write/editor";

export const metadata: Metadata = { title: "Write", robots: { index: false, follow: false } };

export default async function WritePage({ searchParams }: { searchParams: Promise<{ edit?: string; error?: string }> }) {
  const { edit, error } = await searchParams;

  if (!isSetUp()) {
    return <p className="py-10 md:ml-[290px]">Set WRITE_PASSWORD (at least 12 characters) in Vercel, then redeploy. See docs/SETUP.md.</p>;
  }

  if (!(await isWriter())) {
    return (
      <form action={login} className="flex max-w-xs flex-col gap-3 py-10 md:ml-[290px]">
        <label className="flex flex-col gap-1 text-sm">
          Password
          <input type="password" name="password" autoComplete="current-password" required className="rounded border border-rule px-3 py-2 text-base" />
        </label>
        <button type="submit" className="rounded bg-ink px-5 py-2 text-sm font-bold text-paper">
          Sign In
        </button>
        {error && (
          <p role="alert" className="text-sm">
            ⚠ {error === "locked" ? "Too many tries. Wait 15 minutes." : "That password isn't right."}
          </p>
        )}
      </form>
    );
  }

  const editing = edit && /^\d{1,9}$/.test(edit) ? await article(Number(edit)) : null;
  const all = await articleIndex();
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" }); // YYYY-MM-DD

  return (
    <div className="max-w-3xl py-10 md:ml-[290px]">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{editing ? "Edit Article" : "New Article"}</h1>
        <form action={logout}>
          <button type="submit" className="text-sm underline">
            Sign Out
          </button>
        </form>
      </div>

      <Editor key={editing?.id ?? "new"} article={editing} today={today} />

      <h2 className="mt-12 mb-2 text-lg font-bold">Published</h2>
      {all.length === 0 && <p className="text-sm text-muted">Nothing yet.</p>}
      <ul>
        {all.map((a) => (
          <li key={a.id} className="flex items-baseline justify-between gap-4 border-b border-rule py-2 text-sm">
            <span className="min-w-0 break-words">
              {a.title} <span className="text-muted">· {a.date}</span>
            </span>
            <span className="flex gap-4">
              <Link href={`/write?edit=${a.id}`} className="underline">
                Edit
              </Link>
              <DeleteButton id={a.id} title={a.title} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
