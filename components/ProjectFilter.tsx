"use client";
import { useState, type ReactNode } from "react";

/** Filters project cards by category without reloading. Cards stay in the HTML for SEO and no-JS readers. */
export function ProjectFilter({ categories, children }: { categories: { id: string; label: string; count: number }[]; children: ReactNode }) {
  const [active, setActive] = useState("all");
  return (
    <div>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {[{ id: "all", label: "All work", count: categories.reduce((a, c) => Math.max(a, c.count), 0) }, ...categories].map((c) => (
          <button key={c.id} type="button" aria-pressed={active === c.id} onClick={() => setActive(c.id)}>
            {c.label}{c.id !== "all" && <span className="count">{c.count}</span>}
          </button>
        ))}
      </div>
      <div className="grid grid-3 project-grid" data-filter={active}>{children}</div>
      <style>{active === "all" ? "" : `.project-grid .pcard:not([data-categories~="${active}"]){display:none}.project-grid .pcard--wide{grid-column:auto;grid-template-columns:1fr}.project-grid .pcard--wide .pcard__visual{border-right:0;border-bottom:3px solid var(--ink);aspect-ratio:16/10;min-height:0}`}</style>
    </div>
  );
}
