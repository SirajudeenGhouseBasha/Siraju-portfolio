"use client";

import { useEffect, useRef } from "react";
import { PLATFORM_CONTENT, type PlatformProduct } from "@/data/portfolio";
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from "@/lib/gsap";

function StackTokens({
  items,
  emphasis = false,
}: {
  items: string[];
  emphasis?: boolean;
}) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
      {items.map((tech) => (
        <li
          key={tech}
          className={`border px-2.5 py-1 font-mono text-[11px] ${
            emphasis
              ? "border-brass/45 bg-graphite text-ink-light"
              : "border-graphite-line bg-graphite text-ink-muted"
          }`}
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

function ProductSpecPanel({
  product,
  isHub = false,
}: {
  product: PlatformProduct;
  isHub?: boolean;
}) {
  return (
    <article
      className={`relative border p-6 sm:p-7 ${
        isHub
          ? "border-brass/75 bg-graphite-surface"
          : "border-slate-teal/70 bg-graphite-surface/90"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-graphite-line pb-3.5 font-mono text-xs">
        <span className="flex items-center gap-2 text-ink-light">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              isHub ? "bg-brass" : "bg-slate-teal-bright"
            }`}
            aria-hidden="true"
          />
          {product.version}
        </span>
        <span className="text-ink-muted">{product.region}</span>
      </div>

      <h3 className="mt-4 font-display text-[clamp(1.45rem,2.2vw,1.9rem)] font-semibold tracking-[-0.02em] text-ink-light">
        {product.name}
      </h3>
      <p className="mt-1 text-sm text-brass">{product.role}</p>

      <p className="measure-copy mt-4 text-[0.95rem] leading-[1.65] text-ink-muted">
        {product.summary}
      </p>

      <ul className="mt-5 space-y-2 border-t border-graphite-line/80 pt-4 text-sm text-ink-light/90">
        {product.details.map((line) => (
          <li key={line} className="flex items-start gap-2.5">
            <span
              className={`mt-2 h-1 w-2.5 shrink-0 ${
                isHub ? "bg-brass" : "bg-slate-teal"
              }`}
              aria-hidden="true"
            />
            <span className="leading-[1.5]">{line}</span>
          </li>
        ))}
      </ul>

      <StackTokens items={product.stack} emphasis={isHub} />
    </article>
  );
}

export function PlatformSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const hubWrapRef = useRef<HTMLDivElement>(null);
  const applyWrapRef = useRef<HTMLDivElement>(null);
  const outreachWrapRef = useRef<HTMLDivElement>(null);
  const connectorSvgRef = useRef<SVGSVGElement>(null);

  const [applyEngine, outreachPlane] = PLATFORM_CONTENT.branches;

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    const stage = desktopStageRef.current;
    if (!section || !stage) return;

    if (prefersReducedMotion()) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        const svg = connectorSvgRef.current;
        const leftPath = svg?.querySelector<SVGPathElement>("[data-branch-left]");
        const rightPath = svg?.querySelector<SVGPathElement>("[data-branch-right]");
        const leftNode = svg?.querySelector<SVGCircleElement>("[data-node-left]");
        const rightNode = svg?.querySelector<SVGCircleElement>("[data-node-right]");

        const leftBranchEl = applyWrapRef.current;
        const rightBranchEl = outreachWrapRef.current;
        const hubEl = hubWrapRef.current;

        if (!leftPath || !rightPath || !leftBranchEl || !rightBranchEl || !hubEl) return;

        // Initial compacted state radiating from the Job Assistant core
        gsap.set([leftPath, rightPath], { drawSVG: "0%" });
        gsap.set([leftNode, rightNode], { opacity: 0, scale: 0.4, transformOrigin: "center" });
        gsap.set(leftBranchEl, { x: 110, y: -56, opacity: 0.12, scale: 0.94 });
        gsap.set(rightBranchEl, { x: -110, y: -56, opacity: 0.12, scale: 0.94 });
        gsap.set(hubEl, { scale: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top 10%",
            end: "+=115%",
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
          },
        });

        tl.to(
          hubEl,
          {
            scale: 0.97,
            duration: 0.35,
            ease: "none",
          },
          0
        )
          .to(
            [leftPath, rightPath],
            {
              drawSVG: "100%",
              duration: 0.7,
              ease: "power2.inOut",
            },
            0.05
          )
          .to(
            [leftNode, rightNode],
            {
              opacity: 1,
              scale: 1,
              duration: 0.25,
              ease: "power2.out",
            },
            0.48
          )
          .to(
            leftBranchEl,
            {
              x: 0,
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.72,
              ease: "power3.out",
            },
            0.15
          )
          .to(
            rightBranchEl,
            {
              x: 0,
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.72,
              ease: "power3.out",
            },
            0.22
          )
          // Short reading hold once expanded
          .to({}, { duration: 0.38 });
      }, section);

      return () => ctx.revert();
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
  }, []);

  return (
    <section
      id="the-platform"
      ref={sectionRef}
      aria-labelledby="the-platform-heading"
      className="instrument-grid-dark relative bg-graphite py-24 text-ink-light sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="max-w-3xl">
          <h2
            id="the-platform-heading"
            className="font-display text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.025em] text-ink-light"
          >
            {PLATFORM_CONTENT.heading}
          </h2>
          <p className="measure-copy mt-5 text-[1.05rem] leading-[1.65] text-ink-muted">
            {PLATFORM_CONTENT.lead}
          </p>
        </div>

        {/* Desktop pinned hub-and-branch architecture diagram */}
        <div
          ref={desktopStageRef}
          className="mt-12 hidden lg:block"
        >
          <div className="relative pt-4 pb-6">
            {/* Pinned Job Assistant Platform Hub */}
            <div ref={hubWrapRef} className="relative z-20 mx-auto max-w-2xl">
              <ProductSpecPanel product={PLATFORM_CONTENT.hub} isHub />
            </div>

            {/* SVG branching connector manifold */}
            <div className="relative z-10 -my-px h-24 w-full" aria-hidden="true">
              <svg
                ref={connectorSvgRef}
                viewBox="0 0 1200 100"
                fill="none"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <path
                  data-branch-left
                  d="M 600 0 L 600 44 L 290 44 L 290 100"
                  stroke="#C98A2E"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  data-branch-right
                  d="M 600 0 L 600 44 L 910 44 L 910 100"
                  stroke="#4C7A86"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
                <circle
                  cx="600"
                  cy="44"
                  r="5"
                  fill="#12161C"
                  stroke="#C98A2E"
                  strokeWidth="2"
                />
                <circle
                  data-node-left
                  cx="290"
                  cy="94"
                  r="4"
                  fill="#C98A2E"
                />
                <circle
                  data-node-right
                  cx="910"
                  cy="94"
                  r="4"
                  fill="#679AA7"
                />
              </svg>
            </div>

            {/* Two subsystem planes animating outward */}
            <div className="relative z-20 grid grid-cols-2 gap-10">
              <div ref={applyWrapRef} className="will-change-transform">
                <ProductSpecPanel product={applyEngine} />
              </div>
              <div ref={outreachWrapRef} className="will-change-transform">
                <ProductSpecPanel product={outreachPlane} />
              </div>
            </div>
          </div>
        </div>

        {/* Tablet & Mobile vertical stack diagram (legible down to 375px) */}
        <div className="mt-12 lg:hidden">
          <ProductSpecPanel product={PLATFORM_CONTENT.hub} isHub />

          <div className="ml-6 flex h-10 items-center" aria-hidden="true">
            <div className="h-full w-px bg-brass" />
          </div>

          <div className="relative pl-6">
            <div
              className="absolute bottom-6 left-6 top-0 w-px bg-slate-teal/80"
              aria-hidden="true"
            />
            <div className="relative pb-6">
              <span
                className="absolute -left-6 top-8 h-px w-6 bg-brass"
                aria-hidden="true"
              />
              <ProductSpecPanel product={applyEngine} />
            </div>
            <div className="relative">
              <span
                className="absolute -left-6 top-8 h-px w-6 bg-slate-teal"
                aria-hidden="true"
              />
              <ProductSpecPanel product={outreachPlane} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
