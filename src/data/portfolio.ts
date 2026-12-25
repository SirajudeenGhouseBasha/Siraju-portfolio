export interface BuildStage {
  stage: string;
  label: string;
  scope: string;
  reference: string;
}

export interface PlatformProduct {
  id: "job-hunter" | "discovery-matching" | "approval-execution";
  name: string;
  role: string;
  region: string;
  status: string;
  summary: string;
  details: string[];
  stack: string[];
  version: string;
  branchSide?: "left" | "right";
}

export interface DetailPoint {
  title: string;
  body: string;
}

export interface ClientWorkItem {
  id: string;
  name: string;
  subtitle: string;
  links: { label: string; url: string }[];
  year: string;
  summary: string;
  quote: string;
  stack: string[];
  mindset: string;
  mindsetDetails: DetailPoint[];
  architecture: string;
  diagram: string;
  architectureDetails: DetailPoint[];
  outcome: string;
  previewKind: "job-hunter" | "sunlight" | "alphamax" | "avk";
  previewAlt: string;
}

export interface InProgressItem {
  id: string;
  name: string;
  status: string;
  region: string;
  summary: string;
  note: string;
  stack: string[];
}

export const SITE_META = {
  name: "Sirajudeen",
  fullName: "Sirajudeen Ghouse Basha",
  title: "Sirajudeen — Systems Architect & Solo Builder",
  description:
    "I design systems, then build all of them myself. Case studies across AI Job Hunter (approval-first job-hunting copilot), Sunlight (custom phone-case store and 13-state production pipeline), Alphamax (22s scrubbed venue film), and AVK Law Chambers.",
  url: "https://siraju.axevour.com",
  email: "mailto:sirajudeenghousebasha@gmail.com",
  emailLabel: "sirajudeenghousebasha@gmail.com",
  bookingUrl: "https://cal.com/sirajudeen",
  phoneTel: "tel:+919677566620",
  githubUrl: "https://github.com/SirajudeenGhouseBasha",
  location: "India / UAE",
  buildTag: "v3.0.0",
};

export const HERO_CONTENT = {
  headline: "I design systems. Then I build all of them myself.",
  subline:
    "One developer. Approval-first automation, made-to-order commerce pipelines, scroll-driven cinema, and restraint-first legal platforms.",
  primaryAction: "Inspect the system",
  secondaryAction: "Email me",
};

export const BUILD_CONTENT = {
  heading: "The build",
  lead: "Before turning 23, I designed, wrote, and shipped full-stack software across completely different domains — owning schemas, queues, security boundaries, motion choreography, and admin tooling solo.",
  paragraphs: [
    "Every project starts by identifying the constraint that actually matters. On AI Job Hunter, auto-send and auto-submit stay switched off in every automation mode because an outbound application carries the candidate's name. Across 54 Prisma models, 12 migrations, 7 BullMQ queue workers, and 41 test files, the system optimizes for control and explainability rather than volume.",
    "On Sunlight, a phone-case store splits cleanly into two product models instead of one flattened cart: predesigned inventory versus custom made-to-order manufacturing. That work spans 27 Supabase migrations with more than 70 row-level security policies, 37 API route files, 11 admin modules, a 3-state owner order flow, and a guarded 13-state production pipeline.",
    "On Alphamax and AVK Law Chambers, the discipline shifts from backend state machines to restraint and pacing: a single GSAP ScrollTrigger spanning a 22-second virtual film across 484vh with real reduced-motion fallbacks on one side, and a Bar-compliant legal site with a careers portal, Resend-backed flows, and an admin panel on the other.",
  ],
  ledgerTitle: "systems-audit.log",
  ledgerVersion: "4 builds / 2026",
  stages: [
    {
      stage: "01",
      label: "AI Job Hunter core",
      scope: "Express 5 modular monolith, 54 Prisma models across 12 migrations",
      reference: "monorepo",
    },
    {
      stage: "02",
      label: "Job discovery layer",
      scope: "Greenhouse, Lever, Ashby, Adzuna adapters + snapshot-safe expiry",
      reference: "4 boards",
    },
    {
      stage: "03",
      label: "Hybrid MV3 capture",
      scope: "User-initiated Chrome extension, visible page only, 25-result cap",
      reference: "5 portals",
    },
    {
      stage: "04",
      label: "Explainable matching",
      scope: "6 weighted factors (30/25/15/10/10/10), separate eligibility check",
      reference: "deterministic",
    },
    {
      stage: "05",
      label: "Exact-content gate",
      scope: "SHA-256 hash approval before Gmail send or Playwright submission",
      reference: "no auto-send",
    },
    {
      stage: "06",
      label: "Security & encryption",
      scope: "AES-256-GCM answers, scrypt + HttpOnly sessions, AsyncLocalStorage",
      reference: "41 tests",
    },
    {
      stage: "07",
      label: "Sunlight data & RLS",
      scope: "27 Supabase migrations, 70+ RLS policies, S3 signed-URL proxy",
      reference: "37 routes",
    },
    {
      stage: "08",
      label: "Production machine",
      scope: "13-state exhaustive transition map with print & QC retry loops",
      reference: "11 admin",
    },
    {
      stage: "09",
      label: "Alphamax cinema",
      scope: "22s virtual timeline (12s + 10s, 0.4s crossfade), Safari priming",
      reference: "484vh",
    },
    {
      stage: "10",
      label: "AVK Law Chambers",
      scope: "Bar-compliant practice site, careers portal, admin panel, Resend",
      reference: "live",
    },
  ] satisfies BuildStage[],
};

export const PLATFORM_CONTENT = {
  heading: "The system",
  lead: "AI Job Hunter is the deepest backend architecture I have built: an approval-first job-hunting copilot where automation does the legwork and the candidate keeps the final click.",
  hub: {
    id: "job-hunter",
    name: "AI Job Hunter",
    role: "Approval-first job-hunting platform",
    region: "2026",
    status: "monorepo",
    version: "pnpm / 54 models",
    summary:
      "Discovers roles from public job boards, scores them against a candidate profile, researches companies from official sources, drafts Gmail outreach, and pre-fills application forms. Even the most permissive automation mode keeps auto-send and auto-submit switched off.",
    details: [
      "Express 5 modular monolith, React 19 + Vite dashboard, shared Zod package",
      "PostgreSQL via Prisma (54 models, 12 migrations) + 7 Redis/BullMQ queue workers",
      "Approving an email stores a SHA-256 hash of recipient, subject, body, and attachments",
      "Built for multi-tenant isolation (scrypt, HttpOnly cookies, AsyncLocalStorage context)",
    ],
    stack: ["TypeScript", "Express 5", "PostgreSQL + Prisma", "BullMQ + Redis"],
  } satisfies PlatformProduct,
  branches: [
    {
      id: "discovery-matching",
      name: "Discovery & Matching",
      role: "Provider adapters, Chrome MV3, and deterministic scoring",
      region: "Explainable",
      status: "active",
      version: "worker/match",
      branchSide: "left",
      summary:
        "Greenhouse, Lever, Ashby, and Adzuna implement one JobSourceProvider contract with snapshot-safe expiry. Portals without APIs use a user-initiated Manifest V3 Chrome extension capped at 25 visible results with zero background fetching.",
      details: [
        "Weighted factors: skills 30, experience 25, role 15, location 10, education 10, salary 10",
        "Optional AI step can only nudge role and education; falls back deterministically on error",
        "Eligibility stays separate from score; unique per job and profile-version fingerprint",
      ],
      stack: ["JobSourceProvider", "Chrome MV3", "6-Factor Score", "No Guessing"],
    },
    {
      id: "approval-execution",
      name: "Research, Gate & Execution",
      role: "Official-source intel, approval hash, Playwright browser engine",
      region: "Human-in-loop",
      status: "active",
      version: "worker/apply",
      branchSide: "right",
      summary:
        "Company research reads only official, robots.txt-respecting sites and never stores a contact without a source URL. Public job text is treated strictly as untrusted data, and login, CAPTCHA, OTP, MFA, or anti-bot walls pause the run for the candidate.",
      details: [
        "Playwright modules for Greenhouse, Lever, Ashby plus a generic fallback mapper",
        "Screening answers encrypted with AES-256-GCM (key-rotation support included)",
        "4 automation modes run stage by stage — none permit auto-send or auto-submit",
      ],
      stack: ["Playwright", "AES-256-GCM", "Hash Approval", "Challenge Pause"],
    },
  ] satisfies PlatformProduct[],
};

export const CLIENT_WORK_CONTENT = {
  heading: "Case studies: mindset, architecture, outcome",
  lead: "Four verified builds written directly from the code and live sites. Select any project to open its full thesis, ASCII architecture diagram, technical details, and outcome.",
  items: [
    {
      id: "job-hunter",
      name: "AI Job Hunter",
      subtitle: "Approval-first job-hunting platform",
      links: [
        {
          label: "github.com/SirajudeenGhouseBasha/job-assistant",
          url: "https://github.com/SirajudeenGhouseBasha/job-assistant",
        },
      ],
      year: "2026",
      summary:
        "A job-hunt copilot that discovers roles from public job boards, scores them against a candidate profile, researches companies from official sources, drafts Gmail outreach, and pre-fills application forms. It never sends or submits anything without the candidate's explicit approval.",
      quote: "Automation does the legwork. The candidate keeps the final click.",
      stack: [
        "TypeScript",
        "Express 5",
        "React 19 + Vite",
        "PostgreSQL + Prisma",
        "BullMQ + Redis",
        "Playwright",
        "Chrome MV3",
      ],
      mindset:
        "Most job-application automation optimizes for volume: more applications, faster. I treated an application as something that carries the candidate's name, so the core design constraint became control, not speed. Every outbound email and every form submission needs a fresh approval of the exact content that will leave the system, and even the most permissive automation mode ships with auto-send and auto-submit switched off. Anything the system cannot know stays unknown instead of being guessed.",
      mindsetDetails: [
        {
          title: "Approval is bound to content, not intent",
          body: "Approving an email stores a hash of the recipient, subject, body, and attachments. The worker re-checks that hash immediately before the Gmail send, and any edit revokes the approval. A form submission needs approval of the currently captured form snapshot before the submit button is clicked.",
        },
        {
          title: "Humans handle the human checks",
          body: "Login, CAPTCHA, OTP, MFA, and anti-bot walls are modelled as first-class challenge types that pause the run for the candidate. Nothing tries to bypass them, and browser automation only runs on an allowlist of hosts.",
        },
        {
          title: "Public job text is untrusted data",
          body: "Postings are parsed as inert text and are never treated as instructions.",
        },
        {
          title: "No guessed contacts",
          body: "Company research reads only official, robots.txt-respecting company sites, never builds email addresses from naming patterns, and will not keep a recruiter contact without a source URL.",
        },
        {
          title: "Explainable scoring over a black box",
          body: "Matching is rule-based by default. The optional AI step can only nudge the role and education factors. It cannot change skill evidence, eligibility, explanations, or the final score, and it falls back to deterministic scoring on any error.",
        },
      ],
      architecture:
        "A pnpm monorepo built as a modular monolith: an Express 5 API organized by business capability (candidate, resumes, jobs, matching, company intelligence, outreach, applications, tracking, automation, extension, auth), a React + Vite dashboard, a Manifest V3 Chrome extension, and a shared Zod package. PostgreSQL through Prisma is the system of record (54 models across 12 migrations). Redis-backed BullMQ queues and workers handle discovery, detail extraction, verification, cleanup, matching, company research, outreach, application prep, tracking, and automation.",
      diagram: `public boards -> provider adapters -> normalize + dedupe -> jobs
(Greenhouse / Lever / Ashby / Adzuna)                         |
Chrome extension (user-initiated capture) --------------------+
                                                              v
candidate profile + resumes -> match worker -> company research -> approval gate -> Gmail send / form submit
                               (weighted score, (official sites,    (exact-content   (candidate clicks)
                                eligibility)     source evidence)    approval)`,
      architectureDetails: [
        {
          title: "Discovery",
          body: "Greenhouse, Lever, Ashby, and Adzuna implement one JobSourceProvider contract. A provider failure is isolated, and listings only expire after a complete, successful snapshot, so a flaky provider cannot wipe out active jobs. Availability is tracked per board, so a vacancy still listed elsewhere stays active.",
        },
        {
          title: "Hybrid capture",
          body: "LinkedIn, Naukri, Indeed, Hirist, and Shine have no public search APIs, so a user-initiated Manifest V3 extension with per-portal adapters captures only what is already visible on the page (capped at 25 results, no scrolling, no pagination, no background fetching). It pairs with the backend through short-lived bearer tokens.",
        },
        {
          title: "Matching",
          body: "Six weighted factors: skills 30, experience 25, role 15, location and work mode 10, education and eligibility 10, salary and employment 10. Categories are Excellent (85+), Good (70+), Partial (50+), and Poor. Eligibility is kept separate from the score. Each evaluation is unique per job and profile-version fingerprint, so an unchanged profile never re-queues work.",
        },
        {
          title: "Application engine",
          body: "A Playwright browser engine with provider modules for Greenhouse, Lever, and Ashby plus a generic fallback, a field analyzer and mapper, and screening answers encrypted with AES-256-GCM (with key-rotation support).",
        },
        {
          title: "Automation Center",
          body: "Four modes (research only, prepare applications, supervised, limited trusted) run stage by stage with a job prioritizer and daily reports. None of the four modes allows auto-submit or auto-send.",
        },
        {
          title: "Multi-tenant security",
          body: "Built for tenant isolation with scrypt password hashing, HttpOnly session cookies storing only SHA-256 token hashes, CSRF origin checks, rate limiting, security headers, and an AsyncLocalStorage tenant context that background workers validate before running a job (verified by unit and mocked-database tests; live two-user verification was pending Docker availability).",
        },
      ],
      outcome:
        "A candidate-controlled pipeline from new posting to ready-to-send application: ranked, explained, researched, and drafted, where the only steps that touch the outside world are the ones the candidate approved. The build covers 12 schema migrations, 7 queue workers, 7 dashboards, a browser extension for portals that offer no API, and 41 test files across matching, discovery, tracking, the extension, security hardening, and tenant isolation.",
      previewKind: "job-hunter",
      previewAlt:
        "Flow diagram showing public job boards and Chrome MV3 capture passing through matching, official-site research, and exact-content approval gate",
    },
    {
      id: "sunlight",
      name: "Sunlight",
      subtitle:
        "Custom and predesigned phone-case store with a made-to-order production pipeline",
      links: [
        {
          label: "github.com/SirajudeenGhouseBasha/sunlight",
          url: "https://github.com/SirajudeenGhouseBasha/sunlight",
        },
      ],
      year: "2025–26",
      summary:
        "A full e-commerce build for a phone-case brand. Customers either buy a predesigned case or design their own on a live mockup, pay by UPI, and pin their delivery location on a map. The owner verifies payment and ships with a tracking number, with a separate manufacturing workflow handling printing and quality checks.",
      quote:
        "Two kinds of product, two kinds of logic: inventory for one, manufacturing for the other.",
      stack: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Supabase (Postgres, Auth, RLS)",
        "AWS S3",
        "TanStack Query",
        "Tailwind 4",
      ],
      mindset:
        "A phone-case store sells two products that behave nothing alike. A predesigned case is inventory, so the risk is overselling. A custom case is manufacturing, so the risk is printing a customer's artwork that does not fit. I refused to flatten them into one cart-line type and built the system around that split, with a product-type discriminator that decides which rules apply to each item. I also designed for the owner, not just the shopper: the order workflow was deliberately cut down to two actions, verify payment and add tracking, and payment uses UPI with a screenshot and transaction ID matching how customers in India actually pay.",
      mindsetDetails: [
        {
          title: "Validate before manufacturing",
          body: "A custom design is checked against its template before it can enter production: every layer must sit inside the print area, fonts must come from the template's allowed list, font sizes must fall within the template's range, text elements are capped, and text content is limited to 500 characters.",
        },
        {
          title: "Pricing is explicit",
          body: "Predesigned price is base plus modifier unless a price_override is set. Custom price is the product-type base plus the variant modifier. Both are clamped so a price can never go below zero.",
        },
        {
          title: "Simple for the owner",
          body: "Customer-facing order status is only PENDING_PAYMENT, PAID, and SHIPPED. The earlier, more complex status enum was migrated down to these three, and the admin order screen exposes exactly the two actions: verify and ship.",
        },
        {
          title: "Payment without a gateway",
          body: "UPI details (ID, phone, QR code, merchant name) live in a settings table the owner edits from the admin panel. Customers upload a payment screenshot and enter a transaction ID, and the owner verifies it.",
        },
      ],
      architecture:
        "A Next.js App Router application with Supabase as the backend (Postgres, Auth, and row-level security) and AWS S3 for images. Domain logic is pulled out of the route handlers into service modules under src/lib: pricing, stock management, order creation, design validation, and a production pipeline. The 37 API route files handle authentication and validation, then call those services or Supabase directly. Admin routes check the signed-in user's role before doing anything.",
      diagram: `browse / customize -> cart -> checkout (UPI + map pin) -> order: PENDING_PAYMENT
                                                               | owner verifies
                                                               v
                                                       PAID -> SHIPPED (+ tracking)

admin -> production order -> ORDER_RECEIVED -> DESIGN_VALIDATED -> PRINT_QUEUE -> PRINTING
                          -> PRINT_COMPLETED -> QUALITY_CHECK -> QUALITY_PASSED
                          -> PACKAGING -> READY_TO_SHIP -> SHIPPED
                          (print or QC failure loops back to PRINT_QUEUE; cancel from any non-terminal state)`,
      architectureDetails: [
        {
          title: "Data layer",
          body: "27 Supabase migrations covering brands, models, product types, variants, designs, cart, orders, predesigned products, production orders, and UPI settings. Row-level security is enabled on the core tables, with more than 70 policies written across the migrations.",
        },
        {
          title: "Order creation",
          body: "OrderCreator turns a cart into an order in one flow. It validates stock for predesigned items, generates a readable order number (PC<date>-<suffix>), inserts order items, rolls back stock and deletes the order if any item fails, and clears the cart only on success.",
        },
        {
          title: "Production state machine",
          body: "A 13-state workflow with an exhaustive transition map. Any transition not in the map is rejected, failed prints and failed quality checks retry through the queue, and SHIPPED and CANCELLED are terminal. Production orders are initiated from the admin API route, giving the owner explicit control between the 3-state customer flow and manufacturing.",
        },
        {
          title: "Storage",
          body: "Uploads go to S3 with type checks. Images are served through an image-proxy route that redirects to a one-hour signed URL, so the bucket never has to be public.",
        },
        {
          title: "Storefront",
          body: "TanStack Query with a 5-minute stale window for catalogue data, Zustand for UI state, a virtualized product list, and a react-rnd design editor where customers drag, resize, and layer images and text over a case mockup with a camera-cutout mask and touch support. Checkout uses a Leaflet map for a delivery pin.",
        },
        {
          title: "Admin panel",
          body: "11 modules (brands, models, product types, predesigned products, both variant types, orders, production orders, print queue, users, payment settings) built on a shared table, modal, toast, and pagination kit.",
        },
      ],
      outcome:
        "A complete order-to-doorstep flow for a solo merchant: a customer finds or designs a case, checks out with UPI and a map pin, and the owner moves the order forward with two actions. Underneath it sits a manufacturing foundation — design validation, a guarded 13-state production state machine, and a print-queue service — ready to connect to a real printer integration.",
      previewKind: "sunlight",
      previewAlt:
        "Schematic diagram showing Sunlight split between predesigned inventory orders and custom 13-state manufacturing pipeline",
    },
    {
      id: "alphamax",
      name: "Alphamax",
      subtitle: "Cinematic landing page for a premium wedding venue",
      links: [
        {
          label: "github.com/SirajudeenGhouseBasha/Alphamax",
          url: "https://github.com/SirajudeenGhouseBasha/Alphamax",
        },
      ],
      year: "2026",
      summary:
        "A single-page site where the visitor's scroll is the camera. Two venue films are stitched into one continuous timeline and scrubbed frame by frame as you scroll, with five story chapters fading over the footage on the way to a booking call to action.",
      quote: "A venue sells a feeling before it sells a floor plan.",
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "GSAP ScrollTrigger",
        "Framer Motion",
        "Tailwind 4",
        "Supabase (scaffolded)",
      ],
      mindset:
        "Couples choose a wedding venue emotionally first and check the details second, so I built the site as a film rather than a brochure. The page is a near-black canvas with light type, wide letter-spacing, and almost no chrome, so the footage carries the pitch. Two calls to action, Explore the Venue and Book Your Date, repeat at chapter boundaries instead of competing with the visuals. Accessibility is treated as part of the design: visitors who prefer reduced motion get a calm, non-scroll-jacked version of the same story.",
      mindsetDetails: [
        {
          title: "Scroll as playhead",
          body: "The video never runs on its own clock. Scroll progress drives currentTime, which is what gives the footage the feeling of moving with the reader.",
        },
        {
          title: "Chapters, not sections",
          body: "The copy is written as a sequence: Arrival, The Grounds, Golden Hour, The Evening, Begin Your Story. Each one fades in and out over the footage.",
        },
        {
          title: "Reduced motion is a real fallback",
          body: "With prefers-reduced-motion set, nothing is pinned and nothing is scrubbed. Each chapter becomes a plain full-screen section with its copy fully visible and the clip paused on its first frame.",
        },
      ],
      architecture:
        "A Next.js App Router page composed of three sections: a pinned video hero, a cinematic timeline, and a contact section. Two source videos map onto one shared virtual timeline of 22 seconds (12 from the first clip, 10 from the second), driven by a single GSAP ScrollTrigger. One onUpdate callback sets video currentTime, crossfades the two clips across a 0.4-second boundary so there is never a black frame or hard cut, and fades each chapter's copy in and out using only transform and opacity.",
      diagram: `app/page.tsx
 |- HeroSection ........... autoplay video, pinned; pushes in as you scroll
 |- CinematicTimeline ..... 22s virtual timeline, 484vh of scroll
 |    |- clip 1 (0-12s)  -+ crossfade (0.4s)
 |    |- clip 2 (12-22s) -+
 |    |- 5 chapter slides fading over the footage
 |- ContactSection ........ "Begin Your Journey" call to action

hooks: useCinematicTimeline / usescrollscrubvideo / useReducedMotion
ui:    VideoHero / CinematicVideoSection / ScrollProgress / ParallaxSection / TextReveal`,
      architectureDetails: [
        {
          title: "One trigger, one source of truth",
          body: "Using a single ScrollTrigger for the whole span avoids the jank of pin hand-offs between separate sections. The scroll length is derived from the footage (22 seconds at 22vh each, so 484vh).",
        },
        {
          title: "iOS / Safari handling",
          body: "Safari refuses programmatic seeks on a video that has never played. Each clip is primed with a muted play-then-pause before scrubbing starts, otherwise scrubbing silently does nothing on iPhones.",
        },
        {
          title: "Reusable motion layer",
          body: "Scrub and timeline logic live in hooks, so a new cinematic section is configuration (clips and slides) rather than new animation code. Shared GSAP easing tokens and animateFrom / createScrollReveal helpers keep motion consistent.",
        },
        {
          title: "Purpose-built media",
          body: "The timeline uses dedicated scrub video files, separate from the autoplay hero video.",
        },
        {
          title: "Backend-ready scaffold",
          body: "Supabase client and server helpers and an environment template are in place for the next phase — wiring a real inquiry form into the existing contact section.",
        },
      ],
      outcome:
        "A cinematic first impression that proves the concept: scroll-driven storytelling across two films, a guided arrival-to-booking journey, smooth handling of the video seam, and a graceful reduced-motion path. The front-end experience is structured so a live Supabase inquiry form can plug straight into the contact section.",
      previewKind: "alphamax",
      previewAlt:
        "Schematic diagram of Alphamax 22-second virtual timeline with 0.4-second crossfade across two venue film clips",
    },
    {
      id: "avk-firms",
      name: "AVK Law Chambers",
      subtitle: "Full-service law practice, careers portal, and admin panel",
      links: [
        {
          label: "avklawchambers.in",
          url: "https://avklawchambers.in/",
        },
        {
          label: "avklawchambers.in/careers",
          url: "https://avklawchambers.in/careers",
        },
      ],
      year: "2025–26",
      summary:
        "A full-service law firm website based in Lucknow, India covering Civil and Criminal Law, Matrimonial Law, Cyber Crime, GST and Taxation, and Negotiation and Investigation — paired with a dedicated careers portal, Resend-backed messaging, and an admin panel.",
      quote:
        "High-stakes trust comes from restraint, compliance, and legibility — never sales hype.",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "GSAP",
        "Framer Motion",
        "SEO",
        "Resend",
        "Git",
      ],
      mindset:
        "Someone looking for civil or criminal litigation, cyber-crime defense, or tax representation is not looking for agency theatrics. I treated Indian advocate non-solicitation rules as a core design constraint rather than an afterthought disclaimer. Both the main chambers site and the /careers portal carry the same calm, editorial restraint — built around meaningful work, clear judgment, and direct communication instead of promotional noise.",
      mindsetDetails: [
        {
          title: "Compliance built into the UX",
          body: "In line with the rules governing advocates in India, the site frames all content strictly for informational purposes — never solicitation, advertising, or legal advice.",
        },
        {
          title: "Careers written like a real chambers",
          body: "On /careers, the message stays direct and human ('Good people are always worth meeting'), giving advocates and interns a straightforward path to share their CV and the kind of legal work they want to pursue.",
        },
        {
          title: "Restrained motion and strong SEO",
          body: "GSAP and Framer Motion add subtle composure without distracting from dense legal reading, paired with semantic structure and technical SEO for discoverability.",
        },
      ],
      architecture:
        "A Next.js, React, and TypeScript application combining public practice pages, the /careers portal, an internal admin panel for firm operations and content management, and Resend for reliable transactional email delivery. Technical SEO and semantic HTML keep practice areas cleanly indexed.",
      diagram: `avklawchambers.in
 |- Public Chambers Site ... Civil & Criminal / Matrimonial / Cyber Crime / GST / Negotiation
 |- /careers ............... culture, open-call positioning, direct CV outreach
 |- Email delivery ......... Resend transactional messaging
 |- Admin panel ............ internal management for content & submissions
 |- Compliance gate ........ informational non-solicitation notice`,
      architectureDetails: [
        {
          title: "Practice hierarchy",
          body: "Clean, scannable separation across Civil & Criminal Law, Matrimonial Law, Cyber Crime (digital offenses, online fraud, data disputes), GST & Taxation, and Negotiation & Investigation.",
        },
        {
          title: "Email & admin operations",
          body: "Integrated Resend for structured communication delivery alongside an admin panel so the chambers can manage updates and incoming inquiries without touching source code.",
        },
        {
          title: "Motion & search",
          body: "GSAP and Framer Motion tuned for calm pacing on top of semantic, SEO-focused Next.js pages tracked and deployed through Git.",
        },
      ],
      outcome:
        "A live, Bar-compliant digital front desk and careers portal backed by Resend email delivery and an internal admin panel — calm enough for serious legal work, structured clearly for search, and straightforward for the firm to maintain.",
      previewKind: "avk",
      previewAlt:
        "Schematic diagram of AVK Law Chambers practice areas, /careers portal, Resend delivery, and admin panel",
    },
  ] satisfies ClientWorkItem[],
};

export const BUILDING_NOW_CONTENT = {
  heading: "Building now",
  lead: "Active work currently in motion — stated plainly as in-progress builds, not finished claims.",
  items: [
    {
      id: "uae-legal-ai",
      name: "UAE legal AI platform",
      status: "in progress / Hub71",
      region: "Abu Dhabi, UAE",
      summary:
        "A legal AI platform tailored to the UAE regulatory landscape, currently moving through registration with Hub71.",
      note: "Early-stage build and registration — not a shipped product.",
      stack: ["Legal AI", "UAE Compliance", "Multi-tenant"],
    },
    {
      id: "sunlight-alphamax-next",
      name: "Next phase integrations",
      status: "planned / scaffolded",
      region: "Production follow-ups",
      summary:
        "Connecting a live printer integration and atomic stock functions into Sunlight's manufacturing pipeline, and wiring a live Supabase inquiry form into Alphamax's contact section.",
      note: "Listed explicitly so scaffolded code is never misrepresented as finished.",
      stack: ["Supabase", "Printer API", "Atomic SQL"],
    },
  ] satisfies InProgressItem[],
};

export const CONTACT_CONTENT = {
  heading: "Start a conversation",
  lead: "Available for systems architecture, approval-first automation, e-commerce engineering, and high-craft production web builds.",
  emailAction: "Email me",
  callAction: " call",
};
