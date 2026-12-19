"use client";
import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/content";

export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  if (items.length < 2) return null;
  return (
    <nav className="toc" aria-label="Table of contents">
      <span className="kicker">In this article</span>
      <ol>
        {items.map((i) => (
          <li key={i.id} className={i.depth === 3 ? "d3" : ""}>
            <a href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined}>{i.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
