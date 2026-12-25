"use client";

import { useEffect, useRef } from "react";
import { RECRUITER_CONTENT } from "@/data/portfolio";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from "@/lib/gsap";

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const heading = section.querySelector<HTMLElement>("[data-stack-heading]");
      if (heading) {
        gsap.from(heading, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            once: true,
          },
        });
      }

      const rows = section.querySelectorAll<HTMLElement>("[data-stack-row]");
      if (rows.length > 0) {
        gsap.from(rows, {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-stack-matrix]",
            start: "top 82%",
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
      id="tech-stack"
      ref={sectionRef}
      aria-labelledby="tech-stack-heading"
      className="instrument-grid-light relative bg-fog py-24 text-graphite sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h2
            id="tech-stack-heading"
            data-stack-heading
            className="font-display text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.025em] text-graphite"
          >
            {RECRUITER_CONTENT.stackHeading}
          </h2>
          <p className="measure-copy mt-5 text-[1.05rem] leading-[1.65] text-fog-muted">
            {RECRUITER_CONTENT.stackLead}
          </p>
        </div>

        <div
          data-stack-matrix
          className="mt-12 border border-fog-line bg-fog-surface/80"
        >
          <div className="hidden grid-cols-[14rem_1fr_22rem] border-b border-fog-line px-6 py-3.5 font-mono text-xs text-fog-muted lg:grid">
            <span>Layer</span>
            <span>Technologies</span>
            <span>Production proof</span>
          </div>

          <div className="divide-y divide-fog-line">
            {RECRUITER_CONTENT.stackRows.map((row) => (
              <div
                key={row.layer}
                data-stack-row
                className="grid gap-4 px-5 py-6 sm:px-6 lg:grid-cols-[14rem_1fr_22rem] lg:items-start lg:gap-8"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-block h-1.5 w-1.5 shrink-0 bg-brass"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-graphite">
                    {row.layer}
                  </h3>
                </div>

                <ul
                  className="flex flex-wrap gap-2"
                  aria-label={`${row.layer} technologies`}
                >
                  {row.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="border border-fog-line bg-fog px-2.5 py-1 font-mono text-xs text-graphite"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <p className="text-sm leading-[1.6] text-fog-muted">
                  {row.proof}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
