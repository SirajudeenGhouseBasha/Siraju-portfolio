"use client";

import { useEffect, useRef } from "react";
import { HERO_CONTENT, SITE_META } from "@/data/portfolio";
import {
  gsap,
  SplitText,
  registerGsapPlugins,
  prefersReducedMotion,
} from "@/lib/gsap";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const diagramDesktopRef = useRef<SVGSVGElement>(null);
  const diagramMobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    const headline = headlineRef.current;
    if (!section || !headline) return;

    const reduced = prefersReducedMotion();
    if (reduced) {
      return;
    }

    const ctx = gsap.context(() => {
      const split = SplitText.create(headline, {
        type: "chars,words",
        mask: "chars",
      });

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(split.chars, {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: { amount: 0.55, from: "start" },
      });

      if (sublineRef.current) {
        tl.from(
          sublineRef.current,
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.45"
        );
      }

      if (actionsRef.current) {
        tl.from(
          actionsRef.current.children,
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
          },
          "-=0.42"
        );
      }

      // DrawSVG connecting lines just after the headline
      const desktopSvg = diagramDesktopRef.current;
      if (desktopSvg) {
        const lines = desktopSvg.querySelectorAll<SVGElement>("[data-hero-line]");
        const nodes = desktopSvg.querySelectorAll<SVGElement>("[data-hero-node]");
        const pulseRings =
          desktopSvg.querySelectorAll<SVGElement>("[data-hero-pulse]");

        gsap.set(lines, { drawSVG: "0%" });
        gsap.set(nodes, { opacity: 0, scale: 0.92, transformOrigin: "center" });

        tl.to(
          lines,
          {
            drawSVG: "100%",
            duration: 1.05,
            stagger: 0.08,
            ease: "power2.inOut",
          },
          "-=0.35"
        );

        tl.to(
          nodes,
          {
            opacity: 1,
            scale: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
          },
          "-=0.75"
        );

        // Two or three key nodes gently pulse like the system is running
        pulseRings.forEach((ring, index) => {
          gsap.fromTo(
            ring,
            { scale: 1, opacity: 0.75, transformOrigin: "center" },
            {
              scale: 2.35,
              opacity: 0,
              duration: 2.6,
              delay: 0.6 + index * 0.85,
              repeat: -1,
              ease: "power2.out",
            }
          );
        });
      }

      const mobileDiagram = diagramMobileRef.current;
      if (mobileDiagram) {
        gsap.from(mobileDiagram.querySelectorAll("[data-mobile-node]"), {
          opacity: 0,
          y: 12,
          duration: 0.55,
          stagger: 0.07,
          delay: 0.45,
          ease: "power3.out",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="instrument-grid-dark relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-graphite pt-24 pb-12 text-ink-light sm:pt-28 lg:pb-16"
    >
      {/* Background live node-and-line architecture diagram (desktop / tablet) */}
      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        aria-hidden="true"
      >
        <svg
          ref={diagramDesktopRef}
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full opacity-95"
        >
          {/* Ambient orthogonal grid reference rails */}
          <path
            data-hero-line
            d="M 880 120 L 880 760"
            stroke="#28323F"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <path
            data-hero-line
            d="M 680 460 L 1360 460"
            stroke="#28323F"
            strokeWidth="1"
            strokeDasharray="4 8"
          />

          {/* Core Job Assistant hub to infrastructure edges */}
          <path
            data-hero-line
            d="M 1020 460 L 880 460 L 880 650 L 790 650"
            stroke="#4C7A86"
            strokeWidth="1.5"
          />
          <path
            data-hero-line
            d="M 1020 460 L 940 650 L 940 725"
            stroke="#4C7A86"
            strokeWidth="1.25"
          />
          <path
            data-hero-line
            d="M 1020 460 L 1110 650 L 1165 650"
            stroke="#4C7A86"
            strokeWidth="1.25"
          />
          <path
            data-hero-line
            d="M 1020 460 L 1225 460 L 1225 725"
            stroke="#4C7A86"
            strokeWidth="1"
            strokeOpacity="0.65"
          />

          {/* Job Assistant hub branching outward to Auto-Apply and Recruiter Outreach */}
          <path
            data-hero-line
            d="M 1020 460 L 1020 275 L 910 275"
            stroke="#C98A2E"
            strokeWidth="1.75"
          />
          <path
            data-hero-line
            d="M 1020 460 L 1020 275 L 1215 275"
            stroke="#4C7A86"
            strokeWidth="1.75"
          />

          {/* Auto-Apply sub-edges */}
          <path
            data-hero-line
            d="M 850 245 L 850 175 L 775 175"
            stroke="#4C7A86"
            strokeWidth="1"
            strokeOpacity="0.7"
          />
          <path
            data-hero-line
            d="M 850 245 L 850 175 L 950 175"
            stroke="#4C7A86"
            strokeWidth="1"
            strokeOpacity="0.7"
          />

          {/* Outreach sub-edges */}
          <path
            data-hero-line
            d="M 1270 245 L 1270 175 L 1190 175"
            stroke="#4C7A86"
            strokeWidth="1"
            strokeOpacity="0.7"
          />
          <path
            data-hero-line
            d="M 1270 245 L 1270 175 L 1345 175"
            stroke="#4C7A86"
            strokeWidth="1"
            strokeOpacity="0.7"
          />

          {/* Node: Job Assistant Core Hub (pulsing brass) */}
          <g data-hero-node>
            <circle
              data-hero-pulse
              cx="1020"
              cy="460"
              r="18"
              stroke="#C98A2E"
              strokeWidth="1.25"
            />
            <rect
              x="930"
              y="428"
              width="180"
              height="64"
              fill="#181E27"
              stroke="#C98A2E"
              strokeWidth="1.5"
            />
            <circle cx="950" cy="460" r="4" fill="#C98A2E" />
            <text
              x="966"
              y="456"
              fill="#E7E5E0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="12.5"
              fontWeight="500"
            >
              job-assistant
            </text>
            <text
              x="966"
              y="474"
              fill="#98A3B0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="10"
            >
              saas / 24h engine
            </text>
          </g>

          {/* Node: Auto-Apply Engine (pulsing) */}
          <g data-hero-node>
            <circle
              data-hero-pulse
              cx="850"
              cy="275"
              r="14"
              stroke="#4C7A86"
              strokeWidth="1.25"
            />
            <rect
              x="764"
              y="245"
              width="172"
              height="60"
              fill="#12161C"
              stroke="#4C7A86"
              strokeWidth="1.4"
            />
            <circle cx="782" cy="275" r="3.5" fill="#C98A2E" />
            <text
              x="796"
              y="271"
              fill="#E7E5E0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="12"
            >
              auto-apply
            </text>
            <text
              x="796"
              y="289"
              fill="#98A3B0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="10"
            >
              scrape / every 24h
            </text>
          </g>

          {/* Node: Recruiter Mail (pulsing) */}
          <g data-hero-node>
            <circle
              data-hero-pulse
              cx="1270"
              cy="275"
              r="14"
              stroke="#4C7A86"
              strokeWidth="1.25"
            />
            <rect
              x="1182"
              y="245"
              width="176"
              height="60"
              fill="#12161C"
              stroke="#4C7A86"
              strokeWidth="1.4"
            />
            <circle cx="1200" cy="275" r="3.5" fill="#679AA7" />
            <text
              x="1214"
              y="271"
              fill="#E7E5E0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="12"
            >
              recruiter-mail
            </text>
            <text
              x="1214"
              y="289"
              fill="#98A3B0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="10"
            >
              direct outreach
            </text>
          </g>

          {/* Secondary leaf nodes */}
          <g data-hero-node>
            <rect
              x="718"
              y="156"
              width="112"
              height="34"
              fill="#12161C"
              stroke="#28323F"
              strokeWidth="1"
            />
            <text
              x="732"
              y="177"
              fill="#98A3B0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="10"
            >
              multi-cv
            </text>
          </g>
          <g data-hero-node>
            <rect
              x="892"
              y="156"
              width="124"
              height="34"
              fill="#12161C"
              stroke="#28323F"
              strokeWidth="1"
            />
            <text
              x="906"
              y="177"
              fill="#98A3B0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="10"
            >
              dedupe guard
            </text>
          </g>
          <g data-hero-node>
            <rect
              x="1136"
              y="156"
              width="108"
              height="34"
              fill="#12161C"
              stroke="#28323F"
              strokeWidth="1"
            />
            <text
              x="1152"
              y="177"
              fill="#98A3B0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="10"
            >
              send pacing
            </text>
          </g>
          <g data-hero-node>
            <rect
              x="1286"
              y="156"
              width="114"
              height="34"
              fill="#12161C"
              stroke="#28323F"
              strokeWidth="1"
            />
            <text
              x="1302"
              y="177"
              fill="#98A3B0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="10"
            >
              audit log
            </text>
          </g>

          {/* Infrastructure plane nodes */}
          <g data-hero-node>
            <rect
              x="676"
              y="628"
              width="120"
              height="44"
              fill="#181E27"
              stroke="#4C7A86"
              strokeWidth="1"
            />
            <text
              x="694"
              y="654"
              fill="#E7E5E0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="11"
            >
              postgresql
            </text>
          </g>
          <g data-hero-node>
            <rect
              x="882"
              y="724"
              width="116"
              height="44"
              fill="#181E27"
              stroke="#4C7A86"
              strokeWidth="1"
            />
            <text
              x="918"
              y="750"
              fill="#E7E5E0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="11"
            >
              redis
            </text>
          </g>
          <g data-hero-node>
            <rect
              x="1160"
              y="628"
              width="124"
              height="44"
              fill="#181E27"
              stroke="#4C7A86"
              strokeWidth="1"
            />
            <text
              x="1194"
              y="654"
              fill="#E7E5E0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="11"
            >
              bullmq
            </text>
          </g>
          <g data-hero-node>
            <rect
              x="1164"
              y="724"
              width="122"
              height="44"
              fill="#12161C"
              stroke="#28323F"
              strokeWidth="1"
            />
            <text
              x="1190"
              y="750"
              fill="#98A3B0"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="11"
            >
              node.js
            </text>
          </g>
        </svg>

        {/* Left vignette so the headline always holds crisp contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/88 to-graphite/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-graphite to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Foreground */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h1
            ref={headlineRef}
            className="font-display text-[clamp(2.5rem,6.4vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-ink-light"
          >
            {HERO_CONTENT.headline}
          </h1>

          <p
            ref={sublineRef}
            className="measure-copy mt-7 text-[clamp(1.0625rem,1.8vw,1.375rem)] leading-[1.5] text-ink-muted"
          >
            {HERO_CONTENT.subline}
          </p>

          <div ref={actionsRef} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#the-platform"
              className="inline-flex items-center justify-center bg-brass px-6 py-3 text-sm font-medium text-graphite transition-colors hover:bg-brass-soft"
            >
              {HERO_CONTENT.primaryAction}
            </a>
            <a
              href={SITE_META.email}
              className="inline-flex items-center justify-center border border-graphite-line bg-graphite/60 px-6 py-3 text-sm font-medium text-ink-light transition-colors hover:border-slate-teal-bright hover:text-ink-light"
            >
              {HERO_CONTENT.secondaryAction}
            </a>
          </div>
        </div>

        {/* Simplified vertical stack architecture diagram for small screens (~375px) */}
        <div
          ref={diagramMobileRef}
          className="mt-12 md:hidden"
          aria-label="Job Assistant Platform architecture: core SaaS serving automated 24-hour apply and recruiter outreach"
        >
          <div className="border border-graphite-line bg-graphite-surface/85 p-4">
            <div
              data-mobile-node
              className="flex items-center justify-between border border-brass/70 bg-graphite px-3.5 py-2.5"
            >
              <span className="flex items-center gap-2 font-mono text-xs text-ink-light">
                <span className="h-2 w-2 rounded-full bg-brass" aria-hidden="true" />
                job-assistant
              </span>
              <span className="font-mono text-[11px] text-ink-muted">
                saas / 24h
              </span>
            </div>

            <div className="ml-5 h-5 w-px bg-slate-teal" aria-hidden="true" />

            <div className="space-y-2.5 pl-5">
              <div
                data-mobile-node
                className="relative flex items-center justify-between border border-slate-teal/70 bg-graphite px-3.5 py-2.5"
              >
                <span
                  className="absolute -left-5 top-1/2 h-px w-5 bg-slate-teal"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-ink-light">auto-apply</span>
                <span className="font-mono text-[11px] text-ink-muted">multi-cv</span>
              </div>

              <div
                data-mobile-node
                className="relative flex items-center justify-between border border-slate-teal/70 bg-graphite px-3.5 py-2.5"
              >
                <span
                  className="absolute -left-5 top-1/2 h-px w-5 bg-slate-teal"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-ink-light">recruiter-mail</span>
                <span className="font-mono text-[11px] text-ink-muted">outreach</span>
              </div>
            </div>

            <div
              data-mobile-node
              className="mt-4 flex flex-wrap gap-2 border-t border-graphite-line pt-3 font-mono text-[11px] text-ink-muted"
            >
              <span>node.js</span>
              <span>/</span>
              <span>postgresql</span>
              <span>/</span>
              <span>redis</span>
              <span>/</span>
              <span>bullmq</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom baseline bar */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-graphite-line/80 px-5 pt-5 font-mono text-xs text-ink-muted sm:px-8 lg:px-12">
        <span>{SITE_META.fullName}</span>
        <div className="flex flex-wrap items-center gap-6">
          <span>Node.js / PostgreSQL / Redis / BullMQ</span>
          <span className="text-brass">{SITE_META.buildTag}</span>
        </div>
      </div>
    </section>
  );
}
