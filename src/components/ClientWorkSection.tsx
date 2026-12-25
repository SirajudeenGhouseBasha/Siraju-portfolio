"use client";

import { useEffect, useRef, useState } from "react";
import { CLIENT_WORK_CONTENT, type ClientWorkItem } from "@/data/portfolio";
import {
  gsap,
  Flip,
  registerGsapPlugins,
  prefersReducedMotion,
} from "@/lib/gsap";

interface ClientWorkSectionProps {
  tone?: "light" | "dark";
}

function WorkSchematic({ item }: { item: ClientWorkItem }) {
  if (item.previewKind === "job-hunter") {
    return (
      <svg
        viewBox="0 0 360 120"
        fill="none"
        role="img"
        aria-label={item.previewAlt}
        className="h-full w-full"
      >
        <rect x="0" y="0" width="360" height="120" fill="#12161C" />
        <rect x="16" y="20" width="76" height="32" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
        <rect x="16" y="68" width="76" height="32" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
        <path d="M92 36 L118 60 M92 84 L118 60" stroke="#4C7A86" strokeWidth="1.2" />
        <rect x="118" y="38" width="72" height="44" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
        <line x1="190" y1="60" x2="210" y2="60" stroke="#C98A2E" strokeWidth="1.4" />
        <rect x="210" y="34" width="70" height="52" fill="#181E27" stroke="#C98A2E" strokeWidth="1.5" />
        <line x1="280" y1="60" x2="296" y2="60" stroke="#C98A2E" strokeWidth="1.4" />
        <rect x="296" y="42" width="48" height="36" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
        <text x="26" y="39" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">4 boards</text>
        <text x="24" y="87" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">mv3 cap</text>
        <text x="132" y="57" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">match</text>
        <text x="128" y="70" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="7.5">6 factors</text>
        <text x="218" y="57" fill="#C98A2E" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">approve</text>
        <text x="220" y="70" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="7.5">sha-256</text>
        <text x="307" y="63" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">send</text>
      </svg>
    );
  }

  if (item.previewKind === "sunlight") {
    return (
      <svg
        viewBox="0 0 360 120"
        fill="none"
        role="img"
        aria-label={item.previewAlt}
        className="h-full w-full"
      >
        <rect x="0" y="0" width="360" height="120" fill="#12161C" />
        <rect x="18" y="20" width="128" height="32" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
        <text x="28" y="40" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8.5">predesigned (stock)</text>
        <line x1="146" y1="36" x2="180" y2="36" stroke="#4C7A86" strokeWidth="1.2" />
        <rect x="180" y="20" width="160" height="32" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
        <text x="192" y="40" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">PENDING -&gt; PAID -&gt; SHIPPED</text>

        <rect x="18" y="68" width="128" height="32" fill="#181E27" stroke="#C98A2E" strokeWidth="1.4" />
        <text x="32" y="88" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8.5">custom (mockup)</text>
        <line x1="146" y1="84" x2="180" y2="84" stroke="#C98A2E" strokeWidth="1.2" />
        <rect x="180" y="68" width="160" height="32" fill="#181E27" stroke="#C98A2E" strokeWidth="1.4" />
        <text x="196" y="88" fill="#C98A2E" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">13-state print + qc map</text>
      </svg>
    );
  }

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
        <line x1="20" y1="88" x2="340" y2="88" stroke="#28323F" strokeWidth="1" />
        <rect x="24" y="28" width="152" height="44" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
        <rect x="164" y="28" width="12" height="44" fill="#C98A2E" fillOpacity="0.35" stroke="#C98A2E" strokeWidth="1.2" />
        <rect x="176" y="28" width="158" height="44" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
        <text x="58" y="54" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8.5">clip 1 (0-12s)</text>
        <text x="216" y="54" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8.5">clip 2 (12-22s)</text>
        <text x="122" y="106" fill="#C98A2E" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">0.4s crossfade / 484vh</text>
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
      <rect x="20" y="18" width="124" height="22" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
      <rect x="20" y="48" width="124" height="22" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
      <rect x="20" y="78" width="124" height="22" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
      <path d="M144 29 L190 59 M144 59 L190 59 M144 89 L190 59" stroke="#4C7A86" strokeWidth="1.2" />
      <rect x="190" y="20" width="148" height="24" fill="#181E27" stroke="#C98A2E" strokeWidth="1.3" />
      <rect x="190" y="48" width="148" height="24" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
      <rect x="190" y="76" width="148" height="24" fill="#181E27" stroke="#4C7A86" strokeWidth="1.2" />
      <text x="30" y="32" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">civil / criminal</text>
      <text x="30" y="62" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">cyber / gst</text>
      <text x="30" y="92" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">matrimonial</text>
      <text x="204" y="35" fill="#E7E5E0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">chambers + compliance</text>
      <text x="204" y="63" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">/careers portal</text>
      <text x="204" y="91" fill="#98A3B0" fontFamily="var(--font-ibm-plex-mono), monospace" fontSize="8">admin panel + resend</text>
    </svg>
  );
}

export function ClientWorkSection({ tone = "light" }: ClientWorkSectionProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const isDark = tone === "dark";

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

  const borderMuted = isDark ? "border-graphite-line" : "border-fog-line";
  const textPrimary = isDark ? "text-ink-light" : "text-graphite";
  const textMuted = isDark ? "text-ink-muted" : "text-fog-muted";
  const accentText = isDark ? "text-slate-teal-bright" : "text-slate-teal";

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className={`py-24 sm:py-28 ${
        isDark
          ? "instrument-grid-dark bg-graphite text-ink-light"
          : "instrument-grid-light bg-fog text-graphite"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div
          className={`flex flex-col justify-between gap-4 border-b pb-8 md:flex-row md:items-end ${borderMuted}`}
        >
          <div className="max-w-2xl">
            <h2
              id="work-heading"
              className={`font-display text-[clamp(1.85rem,3.4vw,2.7rem)] leading-[1.08] font-semibold tracking-[-0.025em] ${textPrimary}`}
            >
              {CLIENT_WORK_CONTENT.heading}
            </h2>
            <p className={`measure-copy mt-3 text-[0.98rem] leading-[1.6] ${textMuted}`}>
              {CLIENT_WORK_CONTENT.lead}
            </p>
          </div>

          {selectedId && (
            <button
              type="button"
              onClick={() => handleSelect(null)}
              className={`self-start border px-4 py-2 font-mono text-xs transition-colors md:self-auto ${
                isDark
                  ? "border-graphite-line text-ink-light hover:border-brass hover:text-brass"
                  : "border-fog-line text-graphite hover:border-graphite"
              }`}
            >
              Close case study
            </button>
          )}
        </div>

        {/* FLIP 2x2 grid expanding selected item into full-width case study */}
        <div
          ref={railRef}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {CLIENT_WORK_CONTENT.items.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <article
                key={item.id}
                data-flip-id={`work-item-${item.id}`}
                data-flip-card
                className={`border transition-colors ${
                  isSelected
                    ? isDark
                      ? "border-brass/75 bg-graphite-surface md:col-span-2 md:order-first"
                      : "border-graphite bg-fog-surface md:col-span-2 md:order-first"
                    : isDark
                      ? "border-graphite-line bg-graphite-surface/75 hover:border-slate-teal-bright"
                      : "border-fog-line bg-fog hover:border-slate-teal"
                }`}
              >
                {!isSelected ? (
                  <div className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="mb-5 aspect-[3/1] w-full overflow-hidden border border-graphite-line bg-graphite">
                        <WorkSchematic item={item} />
                      </div>

                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className={`font-display text-2xl font-semibold tracking-[-0.02em] ${textPrimary}`}>
                          {item.name}
                        </h3>
                        <span className={`tabular-nums font-mono text-xs ${textMuted}`}>
                          {item.year}
                        </span>
                      </div>

                      <p className={`mt-1 text-xs ${accentText}`}>{item.subtitle}</p>

                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                        {item.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`font-mono text-[11px] underline underline-offset-4 transition-colors hover:text-brass hover:decoration-brass ${
                              isDark
                                ? "text-ink-light/90 decoration-graphite-line"
                                : "text-graphite decoration-fog-line"
                            }`}
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>

                      <p className={`measure-copy mt-4 text-sm leading-[1.65] ${textMuted}`}>
                        {item.summary}
                      </p>

                      <blockquote
                        className={`mt-4 border-l-2 border-brass pl-3 text-sm leading-[1.55] ${
                          isDark ? "text-ink-light" : "text-graphite"
                        }`}
                      >
                        {item.quote}
                      </blockquote>

                      <ul
                        className="mt-4 flex flex-wrap gap-1.5"
                        aria-label={`${item.name} stack`}
                      >
                        {item.stack.map((tech) => (
                          <li
                            key={tech}
                            className={`border px-2 py-0.5 font-mono text-[11px] ${
                              isDark
                                ? "border-graphite-line bg-graphite text-ink-muted"
                                : "border-fog-line text-graphite"
                            }`}
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={`mt-6 border-t pt-4 ${borderMuted}`}>
                      <button
                        type="button"
                        onClick={() => handleSelect(item.id)}
                        aria-expanded="false"
                        className={`font-mono text-xs font-medium underline underline-offset-4 transition-colors hover:text-brass hover:decoration-brass ${
                          isDark
                            ? "text-ink-light decoration-slate-teal-bright"
                            : "text-graphite decoration-slate-teal"
                        }`}
                      >
                        Read full case study
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 sm:p-8 lg:p-10">
                    {/* Case study header */}
                    <div className={`flex flex-col justify-between gap-4 border-b pb-6 md:flex-row md:items-end ${borderMuted}`}>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-3">
                          <h3 className={`font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.06] font-semibold tracking-[-0.025em] ${textPrimary}`}>
                            {item.name}
                          </h3>
                          <span className={`tabular-nums font-mono text-xs ${textMuted}`}>
                            {item.year}
                          </span>
                        </div>
                        <p className={`mt-1.5 text-sm ${accentText}`}>{item.subtitle}</p>
                        <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5">
                          {item.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`font-mono text-xs underline underline-offset-4 transition-colors hover:text-brass hover:decoration-brass ${
                                isDark
                                  ? "text-brass decoration-brass/50"
                                  : "text-graphite decoration-slate-teal"
                              }`}
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelect(null)}
                        aria-expanded="true"
                        className={`self-start border px-4 py-2 text-xs font-medium transition-colors hover:border-brass hover:bg-brass hover:text-graphite md:self-auto ${
                          isDark
                            ? "border-ink-light bg-ink-light text-graphite"
                            : "border-graphite bg-graphite text-fog"
                        }`}
                      >
                        Collapse
                      </button>
                    </div>

                    <p className={`measure-copy mt-6 text-[1.02rem] leading-[1.68] ${textPrimary}`}>
                      {item.summary}
                    </p>

                    <blockquote className={`mt-5 border-l-2 border-brass pl-4 font-display text-lg font-medium ${textPrimary}`}>
                      {item.quote}
                    </blockquote>

                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${item.name} stack`}>
                      {item.stack.map((tech) => (
                        <li
                          key={tech}
                          className={`border px-2.5 py-1 font-mono text-[11px] ${
                            isDark
                              ? "border-graphite-line bg-graphite text-ink-light"
                              : "border-fog-line bg-fog text-graphite"
                          }`}
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {/* Mindset & Architecture full breakdown */}
                    <div className="mt-10 grid gap-10 lg:grid-cols-2">
                      <div>
                        <h4 className="font-mono text-xs text-brass">Mindset</h4>
                        <p className={`measure-copy mt-3 text-sm leading-[1.7] ${textMuted}`}>
                          {item.mindset}
                        </p>

                        <ul className={`mt-6 space-y-4 border-t pt-5 ${borderMuted}`}>
                          {item.mindsetDetails.map((detail) => (
                            <li key={detail.title} className="text-sm leading-[1.62]">
                              <span className={`font-medium ${textPrimary}`}>
                                {detail.title}.
                              </span>{" "}
                              <span className={textMuted}>{detail.body}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-mono text-xs text-brass">Architecture</h4>
                        <p className={`measure-copy mt-3 text-sm leading-[1.7] ${textMuted}`}>
                          {item.architecture}
                        </p>

                        <pre
                          className={`mt-5 overflow-x-auto border p-4 font-mono text-[11px] leading-[1.55] ${
                            isDark
                              ? "border-graphite-line bg-graphite text-ink-light"
                              : "border-graphite-line bg-graphite text-ink-light"
                          }`}
                        >
                          <code>{item.diagram}</code>
                        </pre>

                        <ul className={`mt-6 space-y-4 border-t pt-5 ${borderMuted}`}>
                          {item.architectureDetails.map((detail) => (
                            <li key={detail.title} className="text-sm leading-[1.62]">
                              <span className={`font-medium ${textPrimary}`}>
                                {detail.title}.
                              </span>{" "}
                              <span className={textMuted}>{detail.body}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Outcome */}
                    <div className={`mt-10 border-t pt-6 ${borderMuted}`}>
                      <h4 className="font-mono text-xs text-brass">Outcome</h4>
                      <p className={`measure-copy mt-2.5 text-sm leading-[1.7] ${textPrimary}`}>
                        {item.outcome}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
