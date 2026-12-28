"use client";

import { deleteArticle } from "@/app/write/actions";

export function DeleteButton({ id, title }: { id: number; title: string }) {
  return (
    <form action={deleteArticle} onSubmit={(e) => !confirm(`Delete "${title}"? This can't be undone.`) && e.preventDefault()}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="underline">
        Delete
      </button>
    </form>
  );
}
