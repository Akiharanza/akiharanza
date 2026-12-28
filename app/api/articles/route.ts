import { articlesFrom } from "@/lib/articles";

// The next batch for the home page as you scroll.
export async function GET(request: Request) {
  const offset = Number(new URL(request.url).searchParams.get("offset"));
  if (!Number.isInteger(offset) || offset < 0 || offset > 100000) {
    return new Response("Bad offset", { status: 400 });
  }
  return Response.json(await articlesFrom(offset));
}
