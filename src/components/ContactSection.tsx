import { CONTACT_CONTENT, SITE_META } from "@/data/portfolio";

interface ContactSectionProps {
  tone?: "light" | "dark";
}

export function ContactSection({ tone = "light" }: ContactSectionProps) {
  const isDark = tone === "dark";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={
        isDark
          ? "instrument-grid-dark bg-graphite text-ink-light"
          : "instrument-grid-light bg-fog text-graphite"
      }
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="contact-heading"
              className={`font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] font-semibold tracking-[-0.03em] ${
                isDark ? "text-ink-light" : "text-graphite"
              }`}
            >
              {CONTACT_CONTENT.heading}
            </h2>
            <p
              className={`measure-copy mt-5 text-[1.0625rem] leading-[1.6] ${
                isDark ? "text-ink-muted" : "text-fog-muted"
              }`}
            >
              {CONTACT_CONTENT.lead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <a
              href={SITE_META.email}
              className={`inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium transition-colors ${
                isDark
                  ? "bg-brass text-graphite hover:bg-brass-soft"
                  : "bg-graphite text-fog hover:bg-brass hover:text-graphite"
              }`}
            >
              {CONTACT_CONTENT.emailAction}
            </a>
            <a
              href={SITE_META.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center border px-7 py-3.5 text-sm font-medium transition-colors hover:border-brass hover:bg-brass hover:text-graphite ${
                isDark
                  ? "border-graphite-line text-ink-light"
                  : "border-graphite text-graphite"
              }`}
            >
              {CONTACT_CONTENT.callAction}
            </a>
          </div>
        </div>
      </div>

      <footer
        className={`border-t ${
          isDark
            ? "border-graphite-line bg-graphite-deep/75 text-ink-muted"
            : "border-fog-line bg-fog-surface/65 text-fog-muted"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-6 font-mono text-xs sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <span>
            {SITE_META.fullName} — {SITE_META.location}
          </span>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={SITE_META.email}
              className={
                isDark
                  ? "transition-colors hover:text-ink-light"
                  : "transition-colors hover:text-graphite"
              }
            >
              {SITE_META.emailLabel}
            </a>
            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={
                isDark
                  ? "transition-colors hover:text-ink-light"
                  : "transition-colors hover:text-graphite"
              }
            >
              GitHub
            </a>
            <span>{SITE_META.buildTag}</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
