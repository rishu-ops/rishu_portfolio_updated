"use client";

import { useEffect, useState } from "react";

/** Sticky "On this page" menu that highlights the section currently in view. */
export default function CaseToc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-28">
      <p className="text-[14px] font-semibold text-muted">On this page</p>
      <ol className="mt-4 space-y-1 border-l-2 border-[var(--color-line)]">
        {items.map((it, i) => {
          const on = active === it.id;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={on ? "true" : undefined}
                className={`-ml-0.5 flex items-center gap-3 border-l-2 py-2 pl-4 text-[15px] font-medium transition-colors duration-200 ${
                  on ? "border-brand text-brand" : "border-transparent text-body hover:text-brand"
                }`}
              >
                <span className={`font-display text-[12px] ${on ? "text-brand" : "text-muted"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {it.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
