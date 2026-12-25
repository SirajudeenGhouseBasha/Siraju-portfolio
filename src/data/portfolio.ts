export interface BuildStage {
  stage: string;
  label: string;
  scope: string;
  reference: string;
}

export interface PlatformProduct {
  id: "job-assistant" | "apply-engine" | "outreach-plane";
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

export interface ClientWorkItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  category: string;
  year: string;
  summary: string;
  mindset: string;
  caseStudy: {
    mindset: string;
    architecture: string;
    outcome: string;
  };
  stack: string[];
  previewKind: "avk" | "alphamax" | "sunlight";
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

export interface StackMatrixRow {
  layer: string;
  technologies: string[];
  proof: string;
}

export const RECRUITER_CONTENT = {
  title: "Sirajudeen — Recruiter Brief & Technical Stack",
  description:
    "Scannable technical profile for recruiters and hiring teams: stack matrix, shipped SaaS and production web builds, and solo engineering methodology.",
  role: "Systems Architect & Solo SaaS Builder",
  summary:
    "Under-23 full-stack engineer who designs architecture, writes backend queues and databases, builds animated production interfaces, and deploys systems end to end without a team behind him.",
  facts: [
    { label: "Location", value: "India / UAE" },
    { label: "Focus", value: "SaaS systems, backend automation, frontend craft" },
    { label: "Core stack", value: "TypeScript / Node.js / PostgreSQL / Redis / Next.js" },
    { label: "Availability", value: "Open to engineering & architecture roles" },
  ],
  stackHeading: "Technical stack and proof",
  stackLead:
    "Every technology below maps directly to a live system or architecture practice — no proficiency bars, no filler keywords.",
  stackRows: [
    {
      layer: "Languages & core",
      technologies: ["TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
      proof: "Typed service contracts, schema design, and semantic production interfaces across all builds.",
    },
    {
      layer: "Backend & workers",
      technologies: [
        "Node.js",
        "BullMQ",
        "REST APIs",
        "Scheduled Scrapers",
        "Email Pipelines",
      ],
      proof: "Job Assistant Platform: automated 24-hour scrape, score, multi-CV apply, and recruiter email workers.",
    },
    {
      layer: "Data & reliability",
      technologies: [
        "PostgreSQL",
        "Redis",
        "Idempotency Keys",
        "Rate Limiting",
        "Audit Logging",
      ],
      proof: "Per-user SaaS isolation, locks, duplicate-application guards, and CV-to-email traceability.",
    },
    {
      layer: "Frontend & motion",
      technologies: [
        "Next.js 15",
        "React 19",
        "Tailwind CSS",
        "GSAP",
        "Lenis",
      ],
      proof: "alphamx.axevour.com (scrubbed video), avklawchambers.in (static SSG), sunlight.axevour.com.",
    },
    {
      layer: "Architecture & ops",
      technologies: [
        "SOLID Boundaries",
        "CAP Trade-offs",
        "Static SSG",
        "Accessibility",
        "Compliance UX",
        "Git / Vercel",
      ],
      proof: "35-section engineering reference, 9 adversarial revision cycles, Bar-compliant legal UX.",
    },
  ] satisfies StackMatrixRow[],
  projectsHeading: "Shipped systems and live work",
  projectsLead:
    "Publicly shareable work only. Private client and current-employer systems are intentionally excluded.",
};

export const SITE_META = {
  name: "Sirajudeen",
  fullName: "Sirajudeen Ghouse Basha",
  title: "Sirajudeen — Systems Architect & Solo SaaS Builder",
  description:
    "I design systems, then build all of them myself. Builder of the automated 24-hour Job Assistant SaaS platform and production web systems including avklawchambers.in, alphamx.axevour.com, and sunlight.axevour.com.",
  url: "https://sirajudeen.dev",
  email: "mailto:hello@sirajudeen.dev",
  emailLabel: "hello@sirajudeen.dev",
  bookingUrl: "https://cal.com/sirajudeen",
  githubUrl: "https://github.com/SirajudeenGhouseBasha",
  location: "India / UAE",
  buildTag: "v2.2.0",
};

export const HERO_CONTENT = {
  headline: "I design systems. Then I build all of them myself.",
  subline:
    "One developer. End-to-end architecture — from automated 24-hour SaaS pipelines to restraint-first production web builds.",
  primaryAction: "Inspect the system",
  secondaryAction: "Email me",
};

export const BUILD_CONTENT = {
  heading: "The build",
  lead: "Before turning 23, I designed, built, and shipped full-stack SaaS automation and live production web systems solo — owning architecture, queues, interfaces, and deployment from scratch.",
  paragraphs: [
    "My default instinct is to replace brittle manual work with deterministic systems. When I built the automated Job Assistant Platform as a SaaS product, I did not treat it as a single script — I designed it around isolated user accounts, multi-CV vaults, scheduled 24-hour execution, duplicate-application guards, and direct recruiter email pipelines.",
    "Before trusting any core automation or client system in production, I push the architecture through nine adversarial revision cycles — intentionally trying to break retry safety, tenant isolation, rate limits, and failure recovery until every edge case is accounted for.",
    "A 35-section engineering reference covering SOLID boundaries, CAP theorem trade-offs, and strict data-isolation constraints guides how I write software. That reference underpins a ten-stage solo build roadmap from bare database schema to running scheduled workers and live web deployments.",
  ],
  ledgerTitle: "build-roadmap.log",
  ledgerVersion: "rev-09 / 35 sections",
  stages: [
    {
      stage: "01",
      label: "Data & user isolation",
      scope: "Per-user schema scoping, multi-CV storage, strict access rules",
      reference: "sec 01–05",
    },
    {
      stage: "02",
      label: "Core API & contracts",
      scope: "Domain boundaries, SOLID service layer, explicit error taxonomy",
      reference: "sec 06–10",
    },
    {
      stage: "03",
      label: "Auth & SaaS access",
      scope: "Subscription gating, isolated sessions, user preference profiles",
      reference: "sec 11–14",
    },
    {
      stage: "04",
      label: "Queues & 24h scheduler",
      scope: "Redis locks, BullMQ recurring workers, backoff and retry safety",
      reference: "sec 15–19",
    },
    {
      stage: "05",
      label: "Adversarial reviews",
      scope: "Nine revision cycles breaking assumptions and duplicate paths",
      reference: "sec 20–23",
    },
    {
      stage: "06",
      label: "CAP & failure modes",
      scope: "Idempotency keys, crash recovery, partial-failure handling",
      reference: "sec 24–26",
    },
    {
      stage: "07",
      label: "Privacy & boundaries",
      scope: "Scoped credentials, CV protection, zero cross-user leakage",
      reference: "sec 27–30",
    },
    {
      stage: "08",
      label: "Discovery & matching",
      scope: "Job scraping pipelines scored against profile and multi-CV vault",
      reference: "sec 31–32",
    },
    {
      stage: "09",
      label: "Apply & recruiter mail",
      scope: "Automated 24h submissions paired with direct recruiter outreach",
      reference: "sec 33–34",
    },
    {
      stage: "10",
      label: "Production operations",
      scope: "Traceable application logs, deliverability monitoring, deploys",
      reference: "sec 35",
    },
  ] satisfies BuildStage[],
};

export const PLATFORM_CONTENT = {
  heading: "The system",
  lead: "My flagship solo SaaS: an automated job-application platform running every 24 hours. Scroll to trace how the core platform splits into automated discovery and recruiter outreach.",
  hub: {
    id: "job-assistant",
    name: "Job Assistant Platform",
    role: "Automated job-application SaaS",
    region: "SaaS model",
    status: "live",
    version: "jobs/v1.0",
    summary:
      "Released as a subscription SaaS where job seekers buy access, upload multiple tailored CVs, and set their profile and target preferences. Once configured, the platform runs a disciplined 24-hour cycle end to end.",
    details: [
      "Job seekers purchase SaaS access and manage multiple CVs inside one vault",
      "Matches every discovered listing to the user's profile, preferences, and strongest CV",
      "PostgreSQL, Redis, and BullMQ isolate each user's schedule, quotas, and logs",
      "Every submission and outreach email links directly back to the exact CV used",
    ],
    stack: ["Node.js", "PostgreSQL", "Redis", "BullMQ"],
  } satisfies PlatformProduct,
  branches: [
    {
      id: "apply-engine",
      name: "24h Discovery & Auto-Apply",
      role: "Scheduled scraping and submission engine",
      region: "Every 24 hours",
      status: "active",
      version: "worker/scrape-apply",
      branchSide: "left",
      summary:
        "Recurring workers scan and scrape relevant listings every 24 hours, score each opening against the seeker's profile and preferences, choose the best-matching CV variant, and automatically submit applications.",
      details: [
        "Automated 24-hour scrape, filter, and relevance scoring pipeline",
        "Idempotent duplicate-application guards prevent submitting twice",
        "Per-user rate limiting and retry isolation keep failures contained",
      ],
      stack: ["24h Scheduler", "Scrapers", "Multi-CV Match", "Auto-Apply"],
    },
    {
      id: "outreach-plane",
      name: "Recruiter Outreach & Audit",
      role: "Automated direct email pipeline",
      region: "Per-tenant isolated",
      status: "active",
      version: "worker/outreach",
      branchSide: "right",
      summary:
        "Automated applications alone get lost in portals. Alongside submissions, the platform sends direct recruiter emails tailored to the matched role, user profile, and selected CV — with clean execution history.",
      details: [
        "Automated recruiter email outreach tied to matched listings and preferences",
        "Controlled send pacing to protect sender reputation and deliverability",
        "Traceable audit log recording timestamps, target role, and CV version sent",
      ],
      stack: ["Recruiter Mail", "Send Pacing", "Audit Log", "SaaS Billing"],
    },
  ] satisfies PlatformProduct[],
};

export const CLIENT_WORK_CONTENT = {
  heading: "Selected live work and mindset",
  lead: "Three production sites showing how I think about domain constraints, motion choreography, and restraint. Select any build to read the full mindset and implementation.",
  items: [
    {
      id: "avk-firms",
      name: "AVK Law Chambers",
      domain: "avklawchambers.in",
      url: "https://avklawchambers.in",
      category: "Legal practice — Lucknow, India",
      year: "2025",
      summary:
        "A full-service law firm site covering civil and criminal litigation, matrimonial law, cyber crime, GST taxation, and negotiation — built for authority without marketing noise.",
      mindset:
        "High-stakes trust comes from restraint, compliance, and legibility — never sales hype.",
      caseStudy: {
        mindset:
          "Someone searching for litigation, cyber-crime defense, or tax representation is rarely looking to be entertained. I stripped out agency theatrics completely and treated Indian advocate non-solicitation rules as a core design constraint rather than an afterthought disclaimer. The interface behaves like a composed chambers front desk: calm, structured, informational, and unambiguous.",
        architecture:
          "Semantic HTML hierarchy separating Civil and Criminal Litigation, Matrimonial and Family Law, Cyber Crime and Digital Offenses, GST and Taxation, and Negotiation and Investigation into scannable pathways. Built for fast static delivery, accessible reading measures, and explicit Bar-compliant informational framing before any client initiates contact.",
        outcome:
          "A credible digital presence that respects legal ethics, surfaces practice fit in seconds, and lets the firm's work speak without shouting.",
      },
      stack: ["Next.js", "TypeScript", "Static SSG", "Compliance UX"],
      previewKind: "avk",
      previewAlt:
        "Schematic diagram of AVK Law Chambers practice areas and Bar-compliant informational routing",
    },
    {
      id: "alphamax",
      name: "Alphamax",
      domain: "alphamx.axevour.com",
      url: "https://alphamx.axevour.com",
      category: "Interactive web experience",
      year: "2026",
      summary:
        "Cinematic scroll-driven experience anchored by GSAP ScrollTrigger video chapters, engineered with the pacing and visual confidence of the GTA VI pre-order site.",
      mindset:
        "Treat scroll position as a deterministic playback timeline, not a bag of random effects.",
      caseStudy: {
        mindset:
          "Heavy animation sites usually fail for the same reason: effects layered on top of a weak layout with no pacing budget. For alphamx.axevour.com, my mindset was choreography first — decide the exact handful of transitions that carry physical scale and mood, cut everything decorative, and make every frame feel weighted to the user's scroll wheel.",
        architecture:
          "Scroll-pinned chapter sequences wired through GSAP ScrollTrigger scrub timelines, progressive media loading so initial paint stays responsive, and strictly GPU-composited properties to avoid layout thrashing on desktop and mobile viewports.",
        outcome:
          "A staged arrival experience that holds theatrical pacing without stalling, flickering, or hiding the content behind unnecessary loading gates.",
      },
      stack: ["Next.js", "GSAP ScrollTrigger", "Scrubbed Video", "Axevour"],
      previewKind: "alphamax",
      previewAlt:
        "Schematic diagram of alphamx.axevour.com scroll-scrubbed cinematic video timeline sections",
    },
    {
      id: "sunlight",
      name: "Sunlight",
      domain: "sunlight.axevour.com",
      url: "https://sunlight.axevour.com",
      category: "Axevour production build",
      year: "2026",
      summary:
        "A lean production web build deployed under Axevour, driven by one rule: every section earns its place from real data and renders with zero dead weight.",
      mindset:
        "Ship fast by keeping architecture honest — zero bloated CMS layers, zero empty placeholder shells.",
      caseStudy: {
        mindset:
          "Too many client web builds drag in heavy frameworks, generic card grids, and half-filled template blocks that look identical across industries. On sunlight.axevour.com, I focused on structural honesty: clean visual hierarchy, crisp typographic rhythm, and conditional rendering where sections appear strictly when real content supports them.",
        architecture:
          "Modular component architecture deployed cleanly under the Axevour subdomain infrastructure, keeping presentation decoupled from structured content so updates ship in minutes without brittle forks or redundant boilerplate.",
        outcome:
          "A sharp, fast-loading production deployment with maintainable foundations and clear visual identity — built to be edited and scaled without rewriting.",
      },
      stack: ["React", "TypeScript", "Modular UI", "Axevour"],
      previewKind: "sunlight",
      previewAlt:
        "Schematic diagram of sunlight.axevour.com modular schema-driven production build architecture",
    },
  ] satisfies ClientWorkItem[],
};

export const BUILDING_NOW_CONTENT = {
  heading: "Building now",
  lead: "Active work currently in motion — stated plainly as in-progress builds, not finished claims.",
  items: [
    {
      id: "job-assistant-scale",
      name: "Job Assistant Platform — v2 engine",
      status: "live / iterating",
      region: "SaaS",
      summary:
        "Hardening the 24-hour automated scraping, multi-CV scoring, auto-apply execution, and recruiter-email deliverability loops to support higher user concurrency with clean retry tracking.",
      note: "Core SaaS released; scaling queue reliability and match precision.",
      stack: ["BullMQ", "Redis", "Scrapers", "Email Pipelines"],
    },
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
  ] satisfies InProgressItem[],
};

export const CONTACT_CONTENT = {
  heading: "Start a conversation",
  lead: "Available for systems architecture, automated SaaS engineering, and high-craft production web builds.",
  emailAction: "Email me",
  callAction: "Book a call",
};
