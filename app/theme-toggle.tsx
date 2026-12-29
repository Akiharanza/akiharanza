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

  return (
    <button type="button" role="switch" aria-checked={dark} onClick={toggle} className="ml-auto flex items-center gap-2 py-3">
      Dark Mode
      {/* The knob's position shows the state, not just the colour. */}
      <span aria-hidden="true" className={`flex h-4 w-7 items-center rounded-full border border-ink px-px ${dark ? "justify-end" : "justify-start"}`}>
        <span className="size-3 rounded-full bg-ink" />
      </span>
    </button>
  );
}
