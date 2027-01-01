import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { LinkedInBadge } from "@/app/about/linkedin-badge";
import { SteamGames } from "@/app/about/steam-games";
import { site } from "@/lib/site";
import { strava } from "@/lib/strava";

export const metadata: Metadata = { title: "About" };
export const maxDuration = 60; // the first Steam check of the day can take a while

const heading = "font-serif text-2xl font-bold";

// Waits for a real visitor, so Steam is never asked while the site is being built.
async function Steam() {
  await connection();
  return <SteamGames />;
}

export default function About() {
  const totals = strava.totals.filter((t) => t.value);
  return (
    <div className="space-y-12 pt-10 md:pl-[290px]">
      <section>
        <h1 className="font-serif text-3xl font-bold">About</h1>
        <p className="mt-2 text-muted">I&apos;m {site.author}, an Engineering Manager. This is where I write, and where I keep the things I build.</p>
      </section>

      <section>
        <h2 className={heading}>Work</h2>
        <LinkedInBadge />
        <p className="mt-3">
          <a href={site.linkedin.url} className="text-link underline">
            View My LinkedIn Profile →
          </a>
        </p>
      </section>

      {totals.length > 0 && (
        <section>
          <h2 className={heading}>Out And About</h2>
          <p className="mt-2 text-muted">From Strava{strava.period && `, ${strava.period}`}.</p>
          <dl className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {totals.map((t) => (
              <div key={t.label} className="flex flex-col-reverse rounded-xl border border-rule p-5">
                <dt className="text-sm text-muted">{t.label}</dt>
                <dd className="text-3xl font-bold">{t.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section>
        <h2 className={heading}>Completed On Steam</h2>
        <Suspense fallback={<p role="status" className="mt-3 text-muted">Checking Steam…</p>}>
          <Steam />
        </Suspense>
      </section>
    </div>
  );
}
