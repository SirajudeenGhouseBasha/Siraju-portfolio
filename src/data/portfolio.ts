export interface BuildStage {
  stage: string;
  label: string;
  scope: string;
  reference: string;
}

export interface ReferenceDomain {
  range: string;
  title: string;
  focus: string;
}

export interface PlatformProduct {
  id: "lyncs" | "bloom" | "cafeops";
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
  category: string;
  year: string;
  summary: string;
  caseStudy: {
    brief: string;
    architecture: string;
    outcome: string;
  };
  stack: string[];
  previewKind: "alphamax" | "invitation" | "avk";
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
  title: "Sirajudeen — Systems Architect & Solo SaaS Builder",
  description:
    "I design systems, then build all of them myself. One multi-tenant platform (Lyncs) powering Bloom LMS in the Gulf and CaféOps ERP in India, built solo before 23.",
  url: "https://sirajudeen.dev",
  email: "mailto:hello@sirajudeen.dev",
  emailLabel: "hello@sirajudeen.dev",
  bookingUrl: "https://cal.com/sirajudeen",
  githubUrl: "https://github.com/SirajudeenGhouseBasha",
  location: "India / Gulf",
  buildTag: "v2.0.0",
};

export const HERO_CONTENT = {
  headline: "I design systems. Then I build all of them myself.",
  subline:
    "One developer. One multi-tenant platform. Two products live in two countries.",
  primaryAction: "Inspect the platform",
  secondaryAction: "Email me",
};

export const BUILD_CONTENT = {
  heading: "The build",
  lead: "Before turning 23, I architected, wrote, and shipped a multi-tenant SaaS platform carrying two live enterprise products without a team behind me.",
  paragraphs: [
    "Everything sits on Lyncs, a shared multi-tenant base I designed so separate products in different countries would not repeat the hard work of tenant isolation, identity, background queues, or region-aware caching. Building the foundation once meant a schema change or security rule improved both products at the same time.",
    "Before writing production migration code for Bloom, I pushed the platform design through nine adversarial revision cycles — deliberately trying to break tenancy boundaries, cutover rollback paths, and residency assumptions until the architecture held up under scrutiny.",
    "Along the way, I wrote a 35-section architecture reference covering SOLID boundaries, CAP theorem trade-offs, and Gulf data-residency law. That document governed a ten-stage solo build roadmap from bare database topology to two running products in production.",
  ],
  ledgerTitle: "build-roadmap.log",
  ledgerVersion: "rev-09 / 35 sections",
  stages: [
    {
      stage: "01",
      label: "Tenancy topology",
      scope: "Tenant resolution, PostgreSQL isolation boundaries, key scoping",
      reference: "sec 01–05",
    },
    {
      stage: "02",
      label: "Core API & contracts",
      scope: "Domain boundaries, SOLID service layer, strict error taxonomy",
      reference: "sec 06–10",
    },
    {
      stage: "03",
      label: "Auth & RBAC engine",
      scope: "Cross-tenant session isolation, scoped roles, audit trails",
      reference: "sec 11–14",
    },
    {
      stage: "04",
      label: "Queues & cache plane",
      scope: "Redis tenant namespacing, BullMQ idempotent workers, retries",
      reference: "sec 15–19",
    },
    {
      stage: "05",
      label: "Migration design",
      scope: "Nine adversarial revision cycles, zero-loss rollback paths",
      reference: "sec 20–23",
    },
    {
      stage: "06",
      label: "CAP & failure modes",
      scope: "Consistency budgets, read-after-write guarantees, backoff rules",
      reference: "sec 24–26",
    },
    {
      stage: "07",
      label: "Data residency",
      scope: "Gulf regional storage constraints, auditability, export controls",
      reference: "sec 27–30",
    },
    {
      stage: "08",
      label: "Bloom LMS runtime",
      scope: "Arabic/RTL workflows, nationalization compliance reporting",
      reference: "sec 31–32",
    },
    {
      stage: "09",
      label: "CaféOps ERP runtime",
      scope: "POS, inventory, billing bundle tuned for Indian hospitality",
      reference: "sec 33–34",
    },
    {
      stage: "10",
      label: "Production cutover",
      scope: "Observability, deployment automation, live multi-region operation",
      reference: "sec 35",
    },
  ] satisfies BuildStage[],
};

export const PLATFORM_CONTENT = {
  heading: "The platform",
  lead: "One shared backbone branching into two distinct regional products. Scroll to trace how Bloom LMS and CaféOps ERP pull directly from Lyncs.",
  hub: {
    id: "lyncs",
    name: "Lyncs",
    role: "Multi-tenant backbone",
    region: "Shared core",
    status: "live",
    version: "core/v1.4",
    summary:
      "The shared multi-tenant infrastructure powering both products. Tenant resolution, database isolation, auth, queues, caching, and operational tooling live here once.",
    details: [
      "PostgreSQL tenant isolation with strict query scoping",
      "Redis tenant-prefixed caching and rate limiting",
      "BullMQ asynchronous job pipelines with retry isolation",
      "Shared identity, permissions, and audit event streams",
    ],
    stack: ["Node.js", "PostgreSQL", "Redis", "BullMQ"],
  } satisfies PlatformProduct,
  branches: [
    {
      id: "bloom",
      name: "Bloom LMS",
      role: "Enterprise learning management",
      region: "Gulf region",
      status: "live",
      version: "bloom/v1.2",
      branchSide: "left",
      summary:
        "Built for Gulf enterprise clients where compliance is the product, not an afterthought. Designed around data-residency law, full Arabic/RTL fidelity, and nationalization-linked reporting.",
      details: [
        "Regional data-residency boundaries baked into tenant provisioning",
        "Native Arabic and right-to-left interface and document layouts",
        "Nationalization-linked compliance tracking and audit-ready exports",
      ],
      stack: ["RTL / Arabic", "Residency Law", "Compliance Reports", "Lyncs"],
    },
    {
      id: "cafeops",
      name: "CaféOps ERP",
      role: "Restaurant and café operations",
      region: "India",
      status: "live",
      version: "cafeops/v1.1",
      branchSide: "right",
      summary:
        "Restaurant and café ERP built for the Indian market. Deliberately repositioned against Petpooja as the higher-value operating bundle instead of competing in a race to the lowest sticker price.",
      details: [
        "Unified POS, inventory deduction, purchasing, and shift accounting",
        "Bundle economics engineered for higher operational value per outlet",
        "Fast counter workflows backed by resilient queue synchronization",
      ],
      stack: ["POS + Inventory", "Multi-outlet", "Value Bundle", "Lyncs"],
    },
  ] satisfies PlatformProduct[],
};

export const CLIENT_WORK_CONTENT = {
  heading: "Client and side work",
  lead: "Smaller builds outside the core platform. Select any project to inspect the implementation.",
  items: [
    {
      id: "alphamax",
      name: "Alphamax",
      category: "Event venue site",
      year: "2026",
      summary:
        "Cinematic event-venue website anchored by GSAP ScrollTrigger video sections modeled after the pacing of the GTA VI pre-order site.",
      caseStudy: {
        brief:
          "The venue needed a web presence that conveyed physical scale before a booking inquiry ever landed. Standard gallery grids flattened the room into interchangeable thumbnails.",
        architecture:
          "Scroll-pinned video chapters driven by GSAP ScrollTrigger scrub timelines, lazy-loaded media segments, and strict GPU-composited transforms to keep playback steady across desktop and mobile viewports.",
        outcome:
          "A continuous scroll experience that frames the venue as a staged arrival rather than a brochure.",
      },
      stack: ["Next.js", "GSAP ScrollTrigger", "Scrubbed Video"],
      previewKind: "alphamax",
      previewAlt:
        "Schematic diagram of Alphamax scroll-scrubbed cinematic video timeline sections",
    },
    {
      id: "invitation-generator",
      name: "Invitation Website Generator",
      category: "Multi-event web app",
      year: "2026",
      summary:
        "One codebase serving many weddings, engineered so every page section mounts only when its underlying event data exists.",
      caseStudy: {
        brief:
          "Every wedding needs a different combination of schedule blocks, travel guidance, galleries, and RSVP fields. Maintaining custom forks per couple quickly became brittle.",
        architecture:
          "A single schema-driven application reading per-event configuration manifests. Conditional section boundaries omit empty modules cleanly without leaving awkward gaps, dead nav links, or placeholder copy.",
        outcome:
          "New event microsites spin up from structured data alone while keeping each invitation tailored to the host.",
      },
      stack: ["React", "TypeScript", "Schema-driven UI"],
      previewKind: "invitation",
      previewAlt:
        "Schematic diagram showing one generator core conditionally rendering wedding sections from event data",
    },
    {
      id: "avk-firms",
      name: "AVK Firms",
      category: "Law practice site",
      year: "2025",
      summary:
        "Restrained web architecture for a law practice, prioritizing legibility, authority, and direct consultation routing.",
      caseStudy: {
        brief:
          "Legal prospects arrive looking for clarity and competence, not marketing ornament. The firm needed practice areas structured so visitors can evaluate fit in seconds.",
        architecture:
          "Semantic HTML hierarchy, fast static delivery, accessible typography tuned for long-form reading, and unambiguous contact paths scoped by practice focus.",
        outcome:
          "A composed digital front desk aligned with how a serious legal practice communicates.",
      },
      stack: ["Next.js", "TypeScript", "Static SSG"],
      previewKind: "avk",
      previewAlt:
        "Schematic diagram of AVK Firms practice-area hierarchy and consultation routing",
    },
  ] satisfies ClientWorkItem[],
};

export const BUILDING_NOW_CONTENT = {
  heading: "Building now",
  lead: "Two systems currently in progress. Neither is shipped yet — listed here as active work in motion.",
  items: [
    {
      id: "career-360",
      name: "Career 360",
      status: "in progress",
      region: "Global",
      summary:
        "An auto-apply job-search assistant focused on turning repetitive application workflows into a structured, trackable pipeline.",
      note: "Active prototype — not a shipped product.",
      stack: ["Automation", "Workflow Engine", "TypeScript"],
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
  lead: "Available for systems architecture, multi-tenant product engineering, and direct technical leadership.",
  emailAction: "Email me",
  callAction: "Book a call",
};
