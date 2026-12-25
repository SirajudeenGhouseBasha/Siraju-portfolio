# Portfolio website build prompt

Dec 26, 2026 · @Sirajudeen

## The brief

Build this portfolio around one real fact: you designed and shipped a multi-tenant SaaS platform carrying two live enterprise products, alone, before you turned 23. The site should read like proof of that, not a template that happens to mention it in passing.

Paste everything below into an AI coding tool — this chat, Claude Code, bolt.new, v0, Cursor — as the build brief, or hand it to a developer directly. Treat each section as an instruction to follow, not a suggestion to weigh.

## Design language

Lead with the scale-to-solo contrast everywhere — don’t bury it in an About paragraph. The differentiator here isn’t “frontend developer,” it’s one person running the architecture of an entire multi-tenant platform.

**Palette.** Skip the generic defaults: no warm cream with terracotta, no near-black with acid green, no pastel SaaS-card gradients. Use a cool, blue-tinted graphite as the base (`#12161C`), a cooled fog-white for reversed sections (`#E7E5E0`), a precise brass/amber signal color for the one or two things that matter most per screen (`#C98A2E`), and a muted slate-teal for structural and diagram lines (`#4C7A86`). Think instrument panel, not dashboard SaaS.

**Type.** One confident grotesk with real character for display headlines — not the default Inter. One humanist sans for body copy, under 80 characters a line. Use a monospace face only where it’s earned — version tags, stack labels, a literal build log — since this is a systems builder’s site, not a decorative tic.

**Rules.** No eyebrow labels, no tracked-out all-caps tags, no middle-dot meta strings, no arrows appended to buttons, no identical rounded cards sharing one drop-shadow.

**Layout.** The throughline is architecture — sections read like a system diagram. The flagship-products section renders Lyncs as a hub with Bloom and CaféOps branching from it, not a generic three-card grid.

**Hero.** Open with the claim, not a portrait or a “Hi, I’m X” line — a short, confident statement set large, with a live, subtly animated node-and-line diagram behind it representing the real architecture, not decorative particles. Two or three nodes should gently pulse, like it’s actually running.

## Stack

Every animation runs through GSAP. The Webflow acquisition made the whole plugin set free, including SplitText, MorphSVG and DrawSVG, so nothing here needs a Club GreenSock membership.

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 15 (App Router) + TypeScript | Static generation for speed, a trivial Vercel deploy, and a credible choice coming from someone who builds production platforms |
| Styling | Tailwind CSS | Fast iteration without fighting a design system that isn’t yours |
| Animation | GSAP core + ScrollTrigger + SplitText + Flip + Observer + DrawSVGPlugin | One engine for every motion decision below: load, scroll, hover, transition |
| Smooth scroll | Lenis, synced to GSAP’s ticker | The pairing most current award-winning sites use; GSAP’s own ScrollSmoother is a fine all-GSAP alternative if you’d rather stay single-vendor |
| Component acceleration | React Bits (MIT-licensed, built for portfolios) as a reference only | Reskin anything taken from it — used as-is, it reads as every other AI-built site |
| Hosting | Vercel | Pairs natively with Next.js |
| 3D (optional — skip if short on time) | React Three Fiber for one hero element | Not required; the 2D node diagram above does the same storytelling job for far less effort |

Keep it resourceful: nothing here needs a backend, a CMS, or a database. Content lives in a typed local data file.

## Site map

One scrolling page, six movements, in order. Rewrite the copy in your own voice — the specifics below are real and should stay; placeholder text is the fastest way to make this look templated.

1. **Hero.** Headline, SplitText characters staggering in on load: “I design systems. Then I build all of them myself.” Sub-line: “One developer. One multi-tenant platform. Two products live in two countries.” Background: the animated node-and-line diagram from the design language above.
2. **The build.** Not a bio — a specific account of what the work actually was: architecting Lyncs as the shared multi-tenant base under both products, carrying the Bloom migration-platform design through nine adversarial revision cycles, writing a 35-section architecture reference covering SOLID, CAP theorem and Gulf data-residency law. Fold two or three real numbers into the prose itself — nine revisions, 35 sections, a ten-stage solo build roadmap — instead of a stat-card row.
3. **The platform.** Lyncs as the shared base, Bloom LMS and CaféOps ERP as the two products running on it.
   - **Lyncs** — the multi-tenant backbone (Node.js, PostgreSQL, Redis, BullMQ) underneath both products.
   - **Bloom LMS** — enterprise learning management for Gulf clients, built around data-residency law, Arabic/RTL support and nationalization-linked compliance reporting as the actual product edge, not just another LMS.
   - **CaféOps ERP** — restaurant and café management for the Indian market, repositioned against Petpooja as the higher-value bundle rather than the cheaper option.
4. **Client and side work**, lower emphasis, a card-to-case-study rail: the Alphamax event-venue site (cinematic GSAP ScrollTrigger video sections in the spirit of the GTA VI pre-order site), the Invitation Website Generator (one app serving many weddings, where each section only renders if its data exists), and the AVK Firms law-practice site.
5. **Building now.** A short, plainly labeled “in progress” note: Career 360 (an auto-apply job-search assistant) and a legal AI platform for the UAE, registering with Hub71. These are ideas in motion, not shipped products — say so.
6. **Contact.** Direct: “Email me” or “Book a call.” Active voice, no “Submit.”

## Animation spec

| Moment | Trigger | Technique |
| --- | --- | --- |
| Hero headline | Page load | `SplitText` (`type: "chars, words"`, `mask: "chars"`), staggered `power4.out` reveal |
| Hero diagram | Page load, just after the headline | `DrawSVGPlugin` draws the connecting lines in; two or three nodes pulse on a repeating timeline |
| Section reveals | Scroll into view | `ScrollTrigger` + `SplitText` (`mask: "lines"`) on paragraphs; play once, don’t replay on re-scroll |
| The platform section | Scroll, scrubbed | Pin the Lyncs node with `ScrollTrigger` (`scrub: true`); Bloom and CaféOps animate outward along a motion path as the page scrolls, pulling their case-study text in with them |
| Client work rail | Click / scroll | `Flip` for the card-to-case-study transition — animate the FLIP state, not a crossfade |
| Scrolling itself | Continuous | Lenis, synced into `gsap.ticker` (`gsap.ticker.lagSmoothing(0)`) |
| Cursor | Hover | A small, precise custom cursor (dot or thin ring) that tightens on interactive hover — reads as precision, not playfulness |

Spend the animation budget on these seven moments rather than a hover effect on every card. Everything above respects `prefers-reduced-motion`: keep content visible without its entrance animation, drop the ambient pulse and cursor-follow, keep the Flip transition but cut its duration.

## Before you ship

- [ ] Responsive down to \~375px; the node diagram simplifies to a vertical stack on small screens rather than shrinking illegibly
- [ ] Keyboard-navigable, visible focus states, semantic landmarks, alt text on every image
- [ ] Static/SSG where possible, lazy-loaded media, a lean bundle — GSAP core is small and nothing here needs more
- [ ] Real meta tags, an OG image, a proper page title — this will be shared straight to clients and recruiters
- [ ] Structure and content first, with placeholder motion; layer in the GSAP/Lenis pass once the information architecture is right

## Reference points

For interaction craft and restraint, not a look to copy: [Léo Parpeix’s 2026 portfolio](https://www.awwwards.com/websites/%23060505/), [Artem Shcherban’s recent portfolio](https://www.awwwards.com/inspiration_search/sites_of_the_day/?page=4), and [Bruno Simon’s long-running interactive portfolio](https://www.awwwards.com/inspiration_search/winner_category_portfolio/) — not for its playfulness, but for how confidently it’s built. The common thread across this year’s winners is restraint: one strong interactive idea per site, not a pile of effects.

Sources:

- [GSAP’s plugin suite is now fully free](https://github.com/greensock/GSAP)
- [Lenis – GSAP ScrollTrigger sync pattern](https://github.com/darkroomengineering/lenis)
- [React Bits component library](https://reactbits.dev)
- [Awwwards — portfolio category](https://www.awwwards.com/inspiration_search/winner_category_portfolio/)
