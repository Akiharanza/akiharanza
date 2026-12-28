import type { Metadata } from "next";
import Link from "next/link";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Menu } from "@/app/menu";
import { site } from "@/lib/site";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/400-italic.css";
import "@fontsource/libre-baskerville/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.title, template: `%s · ${site.title}` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <div className="mx-auto max-w-[1120px] px-5">
          <header className="border-b border-ink">
            <nav aria-label="Main" className="flex gap-8 pt-2 text-[13px]">
              <Menu label="Projects" links={site.projects} />
              <Menu label="About" links={site.about} />
            </nav>
            <div className="pt-16 pb-6 sm:pt-24">
              <Link href="/" className="text-[clamp(2.75rem,12vw,82px)] leading-none font-bold tracking-[-0.02em] break-words">
                {site.title}
              </Link>
            </div>
          </header>
          <main className="pb-16">{children}</main>
        </div>
        <SpeedInsights />
      </body>
    </html>
  );
}
