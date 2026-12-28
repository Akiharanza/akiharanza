"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/articles";
import { isWriter, signIn, signOut } from "@/lib/writer";

// Server actions are public endpoints, so each one checks the sign-in itself.

export async function login(formData: FormData) {
  const result = await signIn(String(formData.get("password") ?? ""));
  redirect(result === "ok" ? "/write" : `/write?error=${result}`);
}

export async function logout() {
  await signOut();
  redirect("/");
}

export type SaveResult = { ok: true; id: number } | { ok: false; message: string };

export async function saveArticle(input: { id: number | null; title: string; date: string; content: string }): Promise<SaveResult> {
  if (!(await isWriter())) return { ok: false, message: "You've been signed out. Copy your text, then reload the page and sign in." };

  const title = String(input.title ?? "").trim().slice(0, 200);
  const content = String(input.content ?? "").trim();
  const date = String(input.date ?? "");
  if (!title) return { ok: false, message: "Add a title." };
  if (!content) return { ok: false, message: "Write something first." };
  if (content.length > 200_000) return { ok: false, message: "That's too long for one article." };
  const parsed = new Date(`${date}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime()) || !parsed.toISOString().startsWith(date)) {
    return { ok: false, message: "Add a real date." };
  }

  const sql = db();
  const rows = (
    input.id === null
      ? await sql`insert into articles (title, content, published_on) values (${title}, ${content}, ${date}::date) returning id::int as id`
      : await sql`update articles set title = ${title}, content = ${content}, published_on = ${date}::date where id = ${Number(input.id)} returning id::int as id`
  ) as { id: number }[];
  if (!rows[0]) return { ok: false, message: "That article no longer exists." };

  revalidatePath("/", "layout");
  return { ok: true, id: rows[0].id };
}

export async function deleteArticle(formData: FormData) {
  if (!(await isWriter())) redirect("/write");
  await db()`delete from articles where id = ${Number(formData.get("id")) || 0}`;
  revalidatePath("/", "layout");
  redirect("/write");
}
