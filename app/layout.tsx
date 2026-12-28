import type { Metadata } from "next";
import Link from "next/link";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Menu } from "@/app/menu";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.title, template: `%s · ${site.title}` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <header className="border-b border-rule">
          <div className="mx-auto max-w-2xl px-4 pt-10 text-center">
            <Link href="/" className="font-serif text-4xl font-bold tracking-tight">
              {site.title}
            </Link>
            <nav aria-label="Main" className="mt-4 flex justify-center gap-8 text-sm font-medium">
              <Menu label="Projects" links={site.projects} />
              <Menu label="About" links={site.about} />
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-2xl px-4 pb-16">{children}</main>
        <SpeedInsights />
      </body>
    </html>
  );
}
