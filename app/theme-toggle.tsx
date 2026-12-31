"use client";

import { useSyncExternalStore } from "react";

// The page's data-theme attribute is the source of truth; this follows it.
function watch(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(watch, () => document.documentElement.dataset.theme === "dark", () => false);

  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing may refuse; the choice then lasts until you leave.
    }
  }

  // The chosen one sits in a filled circle, so it doesn't rely on colour.
  const icon = (on: boolean) => `flex size-7 items-center justify-center rounded-full ${on ? "bg-ink text-paper" : "text-muted"}`;

  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark Mode" onClick={toggle} className="ml-auto flex items-center py-2">
      <span aria-hidden="true" className="flex gap-0.5 rounded-full border border-rule p-0.5">
        <span className={icon(!dark)}>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </span>
        <span className={icon(dark)}>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <path d="M20 14.5A8.5 8.5 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.5Z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
