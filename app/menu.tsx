"use client";

import { useEffect, useRef, useState } from "react";

export function Menu({ label, links }: { label: string; links: { name: string; url: string }[] }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // Close on a click elsewhere or the Escape key.
  useEffect(() => {
    if (!open) return;
    const click = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", click);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", click);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button ref={button} type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex items-center gap-1 py-3 hover:underline">
        {label}
        <span aria-hidden="true" className="text-xs">{open ? "▴" : "▾"}</span>
      </button>
      {open && (
        <ul className="absolute left-1/2 z-10 min-w-52 -translate-x-1/2 rounded-md border border-rule bg-paper py-1 shadow-lg">
          {links.map((link) => (
            <li key={link.url}>
              <a href={link.url} onClick={() => setOpen(false)} className="block px-4 py-2 text-center whitespace-nowrap hover:bg-shade">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
