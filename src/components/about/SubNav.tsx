"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Sticky in-page menu under the header; highlights the section currently in view. */
export function SubNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      // A section counts as "current" when it crosses the band just below the sticky bars.
      { rootMargin: "-140px 0px -55% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="About sections"
      className="border-border sticky top-[72px] z-40 border-y bg-white/95 backdrop-blur"
    >
      <ul className="max-w-site mx-auto flex gap-1 overflow-x-auto px-5 sm:px-6 lg:px-8">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "true" : undefined}
              className={cn(
                "relative inline-flex min-h-14 items-center px-4 text-[15px] font-semibold whitespace-nowrap transition-colors",
                active === i.id ? "text-navy" : "text-muted hover:text-navy",
              )}
            >
              {i.label}
              <span
                aria-hidden
                className={cn(
                  "bg-gold absolute inset-x-4 bottom-0 h-0.5 rounded-full transition-opacity",
                  active === i.id ? "opacity-100" : "opacity-0",
                )}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
