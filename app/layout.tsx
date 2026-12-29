import type { Metadata } from "next";
import Link from "next/link";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Menu } from "@/app/menu";
import { site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import { ThemeToggle } from "@/app/theme-toggle";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/400-italic.css";
import "@fontsource/libre-baskerville/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.title, template: `%s · ${site.title}` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The script below sets data-theme before React loads, so React mustn't complain about it.
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="mx-auto max-w-[1120px] px-5">
          {/* On wide screens the header lines up with the article text, leaving the titles on their own. */}
          <header className="md:pl-[290px]">
            <div className="border-b border-ink">
              <nav aria-label="Main" className="flex items-center gap-8 pt-2 text-[13px]">
                <Menu label="Projects" links={site.projects} />
                <Menu label="About" links={site.about} />
                <ThemeToggle />
              </nav>
              <div className="pt-16 pb-6 sm:pt-24">
                <Link href="/" className="text-[clamp(2.75rem,12vw,82px)] leading-none font-bold tracking-[-0.02em] break-words">
                  {site.title}
                </Link>
              </div>
            </div>
          </header>
          <main className="pb-16">{children}</main>
        </div>
        <SpeedInsights />
      </body>
    </html>
  );
}
