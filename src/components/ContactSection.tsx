import { CONTACT_CONTENT, SITE_META } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="instrument-grid-light bg-fog text-graphite"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="contact-heading"
              className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-graphite"
            >
              {CONTACT_CONTENT.heading}
            </h2>
            <p className="measure-copy mt-5 text-[1.0625rem] leading-[1.6] text-fog-muted">
              {CONTACT_CONTENT.lead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <a
              href={SITE_META.email}
              className="inline-flex items-center justify-center bg-graphite px-7 py-3.5 text-sm font-medium text-fog transition-colors hover:bg-brass hover:text-graphite"
            >
              {CONTACT_CONTENT.emailAction}
            </a>
            <a
              href={SITE_META.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-graphite px-7 py-3.5 text-sm font-medium text-graphite transition-colors hover:border-brass hover:bg-brass hover:text-graphite"
            >
              {CONTACT_CONTENT.callAction}
            </a>
          </div>
        </div>
      </div>

      <footer className="border-t border-fog-line bg-fog-surface/65">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-6 font-mono text-xs text-fog-muted sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <span>
            {SITE_META.fullName} — {SITE_META.location}
          </span>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={SITE_META.email}
              className="transition-colors hover:text-graphite"
            >
              {SITE_META.emailLabel}
            </a>
            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-graphite"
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
