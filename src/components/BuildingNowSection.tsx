"use client";

import { useEffect, useRef } from "react";
import { BUILDING_NOW_CONTENT } from "@/data/portfolio";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from "@/lib/gsap";

interface BuildingNowSectionProps {
  tone?: "dark" | "light";
}

export function BuildingNowSection({
  tone = "dark",
}: BuildingNowSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isDark = tone === "dark";

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(section.querySelectorAll("[data-now-item]"), {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });
      ScrollTrigger.refresh();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="building-now"
      ref={sectionRef}
      aria-labelledby="building-now-heading"
      className={`py-20 sm:py-24 ${
        isDark
          ? "bg-graphite text-ink-light"
          : "instrument-grid-light bg-fog text-graphite"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div
          className={`grid gap-10 border-t pt-12 lg:grid-cols-12 ${
            isDark ? "border-graphite-line" : "border-fog-line"
          }`}
        >
          <div className="lg:col-span-4">
            <h2
              id="building-now-heading"
              className={`font-display text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.1] font-semibold tracking-[-0.02em] ${
                isDark ? "text-ink-light" : "text-graphite"
              }`}
            >
              {BUILDING_NOW_CONTENT.heading}
            </h2>
            <p
              className={`measure-copy mt-3 text-sm leading-[1.65] ${
                isDark ? "text-ink-muted" : "text-fog-muted"
              }`}
            >
              {BUILDING_NOW_CONTENT.lead}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {BUILDING_NOW_CONTENT.items.map((item) => (
              <article
                key={item.id}
                data-now-item
                className={`flex flex-col justify-between border p-6 ${
                  isDark
                    ? "border-graphite-line bg-graphite-surface/70"
                    : "border-fog-line bg-fog-surface/80"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="flex items-center gap-2 text-brass">
                      <span
                        className="inline-block h-1.5 w-1.5 rounded-full bg-brass"
                        aria-hidden="true"
                      />
                      {item.status}
                    </span>
                    <span className={isDark ? "text-ink-muted" : "text-fog-muted"}>
                      {item.region}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 font-display text-xl font-semibold tracking-[-0.02em] ${
                      isDark ? "text-ink-light" : "text-graphite"
                    }`}
                  >
                    {item.name}
                  </h3>
                  <p
                    className={`measure-copy mt-2.5 text-sm leading-[1.6] ${
                      isDark ? "text-ink-muted" : "text-fog-muted"
                    }`}
                  >
                    {item.summary}
                  </p>
                </div>

                <div
                  className={`mt-6 border-t pt-3.5 ${
                    isDark ? "border-graphite-line/80" : "border-fog-line"
                  }`}
                >
                  <p
                    className={`font-mono text-[11px] ${
                      isDark ? "text-slate-teal-bright" : "text-slate-teal"
                    }`}
                  >
                    {item.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
