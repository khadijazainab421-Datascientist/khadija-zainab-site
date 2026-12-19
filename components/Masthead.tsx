"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import site from "@/content/site.json";

const NAV = [
  { href: "/projects/", label: "Projects" },
  { href: "/cybersecurity/", label: "Cybersecurity" },
  { href: "/data-science/", label: "Data Science" },
  { href: "/technology/", label: "Technology" },
  { href: "/articles/", label: "Articles" },
  { href: "/about/", label: "About" },
];

export function Masthead({ issueLabel }: { issueLabel: string }) {
  const pathname = usePathname() || "/";
  // The menu belongs to the page it was opened on, so it closes on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  return (
    <header className="masthead">
      <div className="wrap" style={{ position: "relative" }}>
        <div className="masthead__bar">
          <Link href="/" className="wordmark" aria-label={`${site.publication}: home`}>
            {site.publication}
            <small>Khadija Zainab</small>
          </Link>
          <span className="mono masthead__issue" aria-hidden>
            {issueLabel}
          </span>
          <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpenOn(open ? null : pathname)}>
            {open ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className="nav" data-open={open} aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
            <Link href="/articles/#search" className="nav__search" aria-label="Search articles">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.5-4.5" /></svg>
              Search
            </Link>
          </nav>
        </div>
        <hr className="double-rule" />
      </div>
    </header>
  );
}
