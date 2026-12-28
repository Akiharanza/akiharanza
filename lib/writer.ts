// Sign-in for the write page: one password, from the WRITE_PASSWORD variable.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { db } from "@/lib/articles";

const COOKIE = "writer";
const THIRTY_DAYS = 60 * 60 * 24 * 30;

/** Empty if not set, or too short to be safe on a public site. */
const password = () => {
  const value = process.env.WRITE_PASSWORD ?? "";
  return value.length >= 12 ? value : "";
};
export const isSetUp = () => password() !== "";

// The cookie is "<expiry>.<signature>". Changing the password signs you out everywhere.
const sign = (expires: string) => createHmac("sha256", password()).update(`writer:${expires}`).digest("hex");
const sha = (s: string) => createHash("sha256").update(s).digest();

export async function isWriter(): Promise<boolean> {
  if (!isSetUp()) return false;
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!signature || !(Number(expires) > Date.now())) return false;
  return timingSafeEqual(sha(signature), sha(sign(expires)));
}

/** Returns "ok", "wrong" or "locked". Five wrong tries from one address lock it for 15 minutes. */
export async function signIn(attempt: string): Promise<"ok" | "wrong" | "locked"> {
  if (!isSetUp()) return "wrong";
  const h = await headers();
  const key = (h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown").slice(0, 64);
  const sql = db();
  const rows = (await sql`
    select count(*) filter (where key = ${key})::int as mine, count(*)::int as everyone
    from login_attempts where attempted_at > now() - interval '15 minutes'`) as { mine: number; everyone: number }[];
  if (rows[0].mine >= 5 || rows[0].everyone >= 50) return "locked";

  if (!timingSafeEqual(sha(attempt), sha(password()))) {
    await sql`insert into login_attempts (key) values (${key})`;
    await sql`delete from login_attempts where attempted_at < now() - interval '1 day'`;
    return "wrong";
  }
  const expires = String(Date.now() + THIRTY_DAYS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: THIRTY_DAYS,
    path: "/",
  });
  return "ok";
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}
