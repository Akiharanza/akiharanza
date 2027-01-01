"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/site";

// LinkedIn's own badge. Their script fills it in from your public profile, so it stays up to date.
export function LinkedInBadge() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const holder = box.current!;
    const badge = document.createElement("div");
    badge.className = "badge-base LI-profile-badge";
    Object.assign(badge.dataset, {
      locale: "en_GB",
      size: "large",
      theme: document.documentElement.dataset.theme === "dark" ? "dark" : "light",
      type: "HORIZONTAL",
      vanity: site.linkedin.name,
      version: "v1",
    });
    const script = document.createElement("script");
    script.src = "https://platform.linkedin.com/badges/js/profile.js";
    script.async = true;
    holder.replaceChildren(badge, script);
    return () => holder.replaceChildren();
  }, []);

  return <div ref={box} className="mt-4 overflow-x-auto" />;
}
