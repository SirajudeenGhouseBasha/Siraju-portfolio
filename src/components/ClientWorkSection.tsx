"use client";

import { useEffect, useRef, useState } from "react";
import { CLIENT_WORK_CONTENT, type ClientWorkItem } from "@/data/portfolio";
import {
  gsap,
  Flip,
  registerGsapPlugins,
  prefersReducedMotion,
} from "@/lib/gsap";

function WorkSchematic({ item }: { item: ClientWorkItem }) {
  if (item.previewKind === "alphamax") {
    return (
      <svg
        viewBox="0 0 360 120"
        fill="none"
        role="img"
        aria-label={item.previewAlt}
        className="h-full w-full"
      >
        <rect x="0" y="0" width="360" height="120" fill="#12161C" />
        <line x1="20" y1="60" x2="340" y2="60" stroke="#28323F" strokeWidth="1" />
        <rect x="24" y="28" width="96" height="64" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
        <rect x="132" y="20" width="96" height="80" fill="#181E27" stroke="#C98A2E" strokeWidth="1.4" />
        <rect x="240" y="34" width="96" height="52" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
        <line x1="120" y1="60" x2="132" y2="60" stroke="#C98A2E" strokeWidth="1.5" />
        <line x1="228" y1="60" x2="240" y2="60" stroke="#C98A2E" strokeWidth="1.5" />
        <text x="38" y="64" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="9">ch-01 intro</text>
        <text x="145" y="64" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="9">ch-02 scrub</text>
        <text x="252" y="64" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="9">ch-03 hall</text>
      </svg>
    );
  }

  if (item.previewKind === "invitation") {
    return (
      <svg
        viewBox="0 0 360 120"
        fill="none"
        role="img"
        aria-label={item.previewAlt}
        className="h-full w-full"
      >
        <rect x="0" y="0" width="360" height="120" fill="#12161C" />
        <rect x="24" y="38" width="98" height="44" fill="#181E27" stroke="#C98A2E" strokeWidth="1.4" />
        <text x="38" y="64" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="9">event-schema</text>

        <path d="M122 60 L164 60 L164 26 L194 26" stroke="#4C7A86" strokeWidth="1.2" />
        <path d="M122 60 L194 60" stroke="#C98A2E" strokeWidth="1.2" />
        <path d="M122 60 L164 60 L164 94 L194 94" stroke="#28323F" strokeWidth="1.2" strokeDasharray="3 4" />

        <rect x="194" y="12" width="140" height="28" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
        <rect x="194" y="46" width="140" height="28" fill="#181E27" stroke="#C98A2E" strokeWidth="1.2" />
        <rect x="194" y="80" width="140" height="28" fill="#12161C" stroke="#28323F" strokeWidth="1" strokeDasharray="3 3" />

        <text x="208" y="30" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="9">schedule [rendered]</text>
        <text x="208" y="64" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="9">rsvp [rendered]</text>
        <text x="208" y="98" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="9">travel [omitted]</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 120"
      fill="none"
      role="img"
      aria-label={item.previewAlt}
      className="h-full w-full"
    >
      <rect x="0" y="0" width="360" height="120" fill="#12161C" />
      <rect x="24" y="22" width="140" height="22" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
      <rect x="24" y="50" width="140" height="22" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
      <rect x="24" y="78" width="140" height="22" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
      <path d="M164 33 L210 61 M164 61 L210 61 M164 89 L210 61" stroke="#4C7A86" strokeWidth="1.2" />
      <rect x="210" y="38" width="126" height="46" fill="#181E27" stroke="#C98A2E" strokeWidth="1.4" />
      <text x="36" y="36" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="9">litigation</text>
      <text x="36" y="64" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="9">corporate</text>
      <text x="36" y="92" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="9">advisory</text>
      <text x="226" y="65" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="9">consultation</text>
    </svg>
  );
}

export function ClientWorkSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  useEffect(() => {
    registerGsapPlugins();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && selectedId) {
        handleSelect(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleSelect = (nextId: string | null) => {
    const rail = railRef.current;
    if (rail) {
      const items = rail.querySelectorAll<HTMLElement>("[data-flip-card]");
      flipStateRef.current = Flip.getState(items, {
        props: "backgroundColor,borderColor",
      });
    }
    setSelectedId((prev) => (prev === nextId ? null : nextId));
  };

  useEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;

    const reduced = prefersReducedMotion();
    Flip.from(state, {
      duration: reduced ? 0.12 : 0.52,
      ease: "power3.inOut",
      absolute: false,
      nested: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: reduced ? 0.1 : 0.35,
            ease: "power2.out",
          }
        ),
    });

    flipStateRef.current = null;
  }, [selectedId]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="instrument-grid-light bg-fog py-24 text-graphite sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-fog-line pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              id="work-heading"
              className="font-display text-[clamp(1.85rem,3.4vw,2.7rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-graphite"
            >
              {CLIENT_WORK_CONTENT.heading}
            </h2>
            <p className="measure-copy mt-3 text-[0.98rem] leading-[1.6] text-fog-muted">
              {CLIENT_WORK_CONTENT.lead}
            </p>
          </div>

          {selectedId && (
            <button
              type="button"
              onClick={() => handleSelect(null)}
              className="self-start border border-fog-line px-4 py-2 font-mono text-xs text-graphite transition-colors hover:border-graphite md:self-auto"
            >
              Close case study
            </button>
          )}
        </div>

        {/* FLIP card-to-case-study rail */}
        <div
          ref={railRef}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {CLIENT_WORK_CONTENT.items.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <div
                key={item.id}
                data-flip-id={`work-item-${item.id}`}
                data-flip-card
                className={`border transition-colors ${
                  isSelected
                    ? "border-graphite bg-fog-surface md:col-span-3 md:order-first"
                    : "border-fog-line bg-fog hover:border-slate-teal"
                }`}
              >
                <div
                  className={
                    isSelected
                      ? "grid gap-8 p-6 sm:p-8 lg:grid-cols-12"
                      : "flex h-full flex-col justify-between p-5 sm:p-6"
                  }
                >
                  <div className={isSelected ? "lg:col-span-5" : ""}>
                    <div className="mb-4 aspect-[3/1] w-full overflow-hidden border border-graphite-line bg-graphite">
                      <WorkSchematic item={item} />
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-graphite">
                        {item.name}
                      </h3>
                      <span className="tabular-nums font-mono text-[11px] text-fog-muted">
                        {item.year}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-slate-teal">{item.category}</p>

                    <p className="measure-copy mt-3 text-sm leading-[1.6] text-fog-muted">
                      {item.summary}
                    </p>

                    <ul
                      className="mt-4 flex flex-wrap gap-1.5"
                      aria-label={`${item.name} stack`}
                    >
                      {item.stack.map((tech) => (
                        <li
                          key={tech}
                          className="border border-fog-line px-2 py-0.5 font-mono text-[11px] text-graphite"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {isSelected ? (
                    <div className="flex flex-col justify-between border-t border-fog-line pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                      <div className="space-y-5">
                        <div>
                          <h4 className="font-mono text-xs text-brass">
                            Brief
                          </h4>
                          <p className="measure-copy mt-1.5 text-sm leading-[1.65] text-graphite">
                            {item.caseStudy.brief}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-mono text-xs text-brass">
                            Architecture
                          </h4>
                          <p className="measure-copy mt-1.5 text-sm leading-[1.65] text-graphite">
                            {item.caseStudy.architecture}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-mono text-xs text-brass">
                            Outcome
                          </h4>
                          <p className="measure-copy mt-1.5 text-sm leading-[1.65] text-graphite">
                            {item.caseStudy.outcome}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-end border-t border-fog-line pt-4">
                        <button
                          type="button"
                          onClick={() => handleSelect(null)}
                          aria-expanded="true"
                          className="border border-graphite bg-graphite px-4 py-2 text-xs font-medium text-fog transition-colors hover:border-brass hover:bg-brass hover:text-graphite"
                        >
                          Collapse
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 pt-4 border-t border-fog-line/80">
                      <button
                        type="button"
                        onClick={() => handleSelect(item.id)}
                        aria-expanded="false"
                        className="font-mono text-xs font-medium text-graphite underline decoration-slate-teal underline-offset-4 transition-colors hover:text-brass hover:decoration-brass"
                      >
                        Read case study
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
