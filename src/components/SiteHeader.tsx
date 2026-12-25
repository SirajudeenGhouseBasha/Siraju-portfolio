"use client";

import { useEffect, useState } from "react";
import { SITE_META } from "@/data/portfolio";

interface SiteHeaderProps {
  showStack?: boolean;
}

export function SiteHeader({ showStack = false }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { href: "#the-build", label: "The build" },
    { href: "#the-platform", label: "The system" },
    ...(showStack ? [{ href: "#tech-stack", label: "Stack" }] : []),
    { href: "#work", label: "Work" },
    { href: "#building-now", label: "Now" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? "border-graphite-line bg-graphite/92 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-sm font-medium text-ink-light transition-colors hover:text-brass focus-visible:text-brass"
        >
          <span
            className="inline-block h-2 w-2 rounded-full bg-brass"
            aria-hidden="true"
          />
          <span className="font-display text-[0.95rem] font-semibold tracking-tight">
            {SITE_META.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink-light focus-visible:text-ink-light"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="border border-graphite-line px-3.5 py-1.5 font-mono text-xs text-ink-light transition-colors hover:border-brass hover:text-brass"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
