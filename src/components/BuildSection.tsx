"use client";

import { useEffect, useRef } from "react";
import { BUILD_CONTENT } from "@/data/portfolio";
import {
  gsap,
  ScrollTrigger,
  SplitText,
  registerGsapPlugins,
  prefersReducedMotion,
} from "@/lib/gsap";

export function BuildSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const heading = section.querySelector<HTMLElement>("[data-build-heading]");
      if (heading) {
        gsap.from(heading, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            once: true,
          },
        });
      }

      const paragraphs = section.querySelectorAll<HTMLElement>(
        "[data-split-paragraph]"
      );
      paragraphs.forEach((el) => {
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line-mask",
        });

        gsap.from(split.lines, {
          yPercent: 105,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });

      const rows = section.querySelectorAll<HTMLElement>("[data-roadmap-row]");
      if (rows.length > 0) {
        gsap.from(rows, {
          x: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.04,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-roadmap-ledger]",
            start: "top 80%",
            once: true,
          },
        });
      }

      ScrollTrigger.refresh();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="the-build"
      ref={sectionRef}
      aria-labelledby="the-build-heading"
      className="instrument-grid-light relative bg-fog py-24 text-graphite sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Editorial prose column */}
          <div className="lg:col-span-6">
            <h2
              id="the-build-heading"
              data-build-heading
              className="font-display text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.025em] text-graphite"
            >
              {BUILD_CONTENT.heading}
            </h2>

            <p
              data-split-paragraph
              className="measure-copy mt-8 font-display text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.35] font-medium tracking-[-0.015em] text-graphite"
            >
              {BUILD_CONTENT.lead}
            </p>

            <div className="mt-8 space-y-6 text-[1.02rem] leading-[1.7] text-fog-muted">
              {BUILD_CONTENT.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  data-split-paragraph
                  className="measure-copy"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Earned monospace architecture build ledger */}
          <div className="lg:col-span-6 lg:pl-6">
            <div
              data-roadmap-ledger
              className="border border-fog-line bg-fog-surface/80"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-fog-line px-5 py-3.5 font-mono text-xs">
                <span className="flex items-center gap-2 font-medium text-graphite">
                  <span
                    className="inline-block h-1.5 w-1.5 bg-brass"
                    aria-hidden="true"
                  />
                  {BUILD_CONTENT.ledgerTitle}
                </span>
                <span className="text-fog-muted">
                  {BUILD_CONTENT.ledgerVersion}
                </span>
              </div>

              <ol className="divide-y divide-fog-line/90">
                {BUILD_CONTENT.stages.map((item) => (
                  <li
                    key={item.stage}
                    data-roadmap-row
                    className="grid grid-cols-[2.4rem_1fr] gap-x-3 gap-y-1 px-5 py-3.5 sm:grid-cols-[2.4rem_10.5rem_1fr_auto] sm:items-baseline"
                  >
                    <span className="tabular-nums font-mono text-xs font-medium text-brass">
                      {item.stage}
                    </span>
                    <span className="text-sm font-medium text-graphite">
                      {item.label}
                    </span>
                    <span className="col-start-2 text-xs leading-relaxed text-fog-muted sm:col-start-3">
                      {item.scope}
                    </span>
                    <span className="col-start-2 font-mono text-[11px] text-slate-teal sm:col-start-4 sm:text-right">
                      {item.reference}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
