# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The portfolio serves three layered audiences. A visitor should self-select into the right depth within five seconds, then get richer content if they stay.

- **Primary: technical recruiters and hiring managers in Germany and the EU.** Scanning a GitHub profile README or landing on iankitkumar.in during a sourcing pass. They want a fast yes/no on fit: location, relocation status, stack, seniority, contact.
- **Secondary: IT security, DevOps, CloudOps and AI hiring managers in Germany.** Dig past the first fold for evidence of scope, scale, and recent work. Want credible claims, easy access to deeper material, and a sense of whether the candidate can ship.
- **Tertiary: peers in DevOps, SRE, MLOps, and AI-engineering communities.** Visiting for reasons other than hiring: project interest, voice, taste, conversation starters.

Decision shape the design must protect: the first five seconds answer the recruiter's question; the rest serves managers and peers without contradicting the first impression.

## Product Purpose

Ankit Kumar's personal site and GitHub profile presence. It communicates a **cloud and security engineer who automates infrastructure and ships deterministic AI tooling**, anchored in real Splunk, Azure, AWS, Terraform, MCP, and AI-powered security work, and routes interested visitors to the right follow-up surface (resume, GitHub, LinkedIn, blog).

Success looks like: a recruiter or manager can confirm fit (Pune, relocating to Germany, Splunk multi-site + Azure + AWS + Terraform + SOC2 and tenant governance, open to IT security/DevOps/CloudOps/AI roles, six open-source tools) from the profile alone, without needing to ask. Failure looks like: a visitor leaves unsure of location, relocation status, or how to make contact.

## Positioning

Layered, with a deliberate order:

1. **Security, cloud operations and AI, on one evidence base.** This is the lead. Where a wrong answer is expensive, rules decide and the model only explains. Built on real production ownership at Wolters Kluwer (Splunk multi-site, Azure tenant governance, Terraform, SOC2 controls, zero-day response) and six open-source MIT tools (tfscan, incidentlens, policyrag, azpipegen, n8n hub, kittybot).
2. **Reliability + operability in the bones.** Defined RPO/RTO, audit-ready telemetry, change control that doesn't fight the team. These are the boring skills that matter in production and that the new direction inherits, not replaces.
3. **One identity, three surfaces.** The career arc is the story; each surface renders it in its own idiom — the profile card in a terminal register, the portfolio site in a typographic register, the blog in its own theme. The claim set and the voice stay identical.

Mechanism: the visible artifacts are a system-summary card and a long-form profile page. Both imply a practitioner who ships and documents, which is the brand.

## Operating Context

- Visitor path: search or LinkedIn → iankitkumar.in (deeper) → GitHub / LinkedIn / email contact. The portfolio is the routing surface, not the destination.
- Three products serve the same identity. They are designed to read as one person across GitHub, the personal domain, and the blog.
- Static, content-driven, no backend. Every fact lives in a content collection; any unverifiable claim carries a `confirm: true` flag rendered as a `verify` badge.

## Surfaces

The product ships across three repos. They share the audience, positioning, evidence, principles, and brand commitments above. They differ in stack, output, and operating constraints. The durable product truth lives in this file; the per-surface detail lives in each repo's PRODUCT.md so each surface can stay in lockstep without duplication.

### Surface 1 — GitHub profile cards (neofetch SVGs)

- **Repo**: `github.com/i-ankitkumar/i-ankitkumar`
- **Stack**: Python 3.12 + Pillow + chafa (chafa is CI-only)
- **Output**: `dark_mode.svg` and `light_mode.svg`, ~120 KB each, well under GitHub's 250 KB profile-image cap
- **Where it renders**: GitHub profile README (img tag)
- **CI**: GitHub Actions cron `30 6 * * *` and on push of `config.json`, `scripts/**`, `assets/portrait.png`, or the workflow file. Generated artifacts are committed back to the repo
- **Local override**: `assets/portrait.png` overrides the GitHub avatar for the ASCII side. The auto-refresh must not silently replace it
- **Customization point**: `config.json` (bio, contact, ascii source). The generator and SVGs are derived; edit the generator and the config, not the SVGs
- **Visual register**: the terminal/CLI idiom is the binding aesthetic for this surface. The GitHub-style dark palette, monospace, key/value rows, and the ASCII side are the brand here and are not replaced by the portfolio site's typographic register
- **What this surface does NOT do**: it does not host the portfolio, host a CV PDF, or run an interactive terminal. It is the static identity card

### Surface 2 — Live site at iankitkumar.in

- **Repo**: `github.com/i-ankitkumar/iankitkumar.in`
- **Stack**: Astro 7 + TypeScript + plain CSS. No framework runtime shipped; content collections drive every fact
- **Output**: static HTML/CSS, one bundle of inline theme/IO JS, no analytics
- **Hosting**: Cloudflare Pages, project name `iankitkumar-in`, branch `main`
- **Deploy**: `npx wrangler pages deploy dist --project-name=iankitkumar-in --branch=main --commit-dirty=true` (CF Pages Git integration also wired)
- **Local dev**: `npm install && npm run dev` (Astro at `localhost:4321`); `npm run build` produces `dist/`; `npm run preview` serves the built site
- **Customization point**: `src/content/` collections (`experiences/`, `projects/`, `certs/`, `experiments/`, `tools/`). Every visible fact has frontmatter; the schema is the source of truth
- **Visual register**: inspection report. A warm paper sheet (`#F8F6EF`) with ink-black rules, IBM Plex Sans reading and IBM Plex Mono measuring. The page is structured as a Prüfprotokoll: letterhead, report metadata, a measured-values table with verdicts, ruled entries, and a verification stamp. Two accent hues only: blue for a passed verdict, rust for one still open. The report is ruled, not rounded — radii stay at 2-3px
- **What this surface does NOT do**: it does not host the blog (separate repo), generate the SVG cards (Surface 1), or run a backend. All interactivity is client-side JS (theme toggle, scroll-reveal)

### Surface 3 — Blog at blog.iankitkumar.in (separate repo, not in this workspace)

- **Repo**: `github.com/i-ankitkumar/blog.iankitkumar.in`
- **Stack**: Astro + Tailwind + Content Collections, theme `Brutal` (ElianCodes)
- **Hosting**: Cloudflare Pages, project name `blog-iankitkumar-in`
- **Customization point**: Markdown in `src/data/blog/`
- **What this surface does NOT do**: it is a writing surface, not an identity surface. It carries no bio, no contact, no certs. Neither the portfolio's typographic register nor the profile card's terminal register applies to the blog theme; the blog is allowed to feel like a blog. PRODUCT.md applies only in the parts that don't conflict (audience, voice, evidence)

## Capabilities and Constraints

**Capabilities (confirmed):**

- Renders a single, identity-coherent profile page from typed content collections.
- Every fact on the page traces to a content entry; nothing is hard-coded in page templates.
- Anything still under review carries a `confirm: true` flag surfaced as a `verify` badge in the UI.
- Dark/light theme toggle, system preference respected on first paint.
- Sitemap, JSON-LD Person schema, Open Graph, Twitter card, security headers, custom 404.

**Constraints (binding):**

- Every claim is verifiable and must remain so. Cert list (Terraform Associate, AZ-104, RHCSA, AZ-900, AI-900, AZ-400 in progress) and language levels (English C1, Hindi Native, German A2) are factual. Future design work must not invent additional certs, client logos, testimonials, employers, or metrics.
- AWS, MCP, AI-powered security tooling, and "relocating to Germany" are **newer claims** added during the v2 rewrite and have been signed off; they now carry `confirm: false`. Only the relocation *window* remains unconfirmed (`relocateWindow: true`).
- The site states "relocating to Germany", not "relocating to Heidelberg". Heidelberg is a partner-linked location and is not published on this surface. The card (Surface 1) is deliberately coarser still: "Pune, India -> Germany".
- EU Blue Card eligibility is **not published on any public surface**, including this site's `resume.pdf`. It is a legal status that depends on a job offer: the employer sponsors it, and the applicant applies at the German embassy in Mumbai only once an offer is in hand. Publishing "EU Blue Card eligible" before then states a status that is not yet true, so the surface states relocation status ("relocating to Germany") instead and says nothing about eligibility. This decision came from Ankit on 2026-11-06, superseding the earlier rule that the claim should be stated strongly.
- Location is **Pune** for the v2 site (matches the work entries on the CV and the recent memory note about CV/LinkedIn being updated). The CV header still says Mumbai; that is a separate live document.
- Generated artifacts in content collections are committed and tracked; the public assets in `public/` are copied from the existing live repo and are also committed.
- The **inspection-report register is the binding product direction for this surface**: warm paper ground, ink rules, IBM Plex Sans and IBM Plex Mono, blue for a passed verdict and rust for an open one, ruled entries instead of shadow-as-border cards. This replaces the earlier monochrome-precision constraint and was chosen by Ankit from five presented directions. The profile card (Surface 1) keeps its own terminal register; that does not license this surface to follow it, and the report register does not license that surface to abandon terminal.
- The report metaphor is structural, not decorative: measured values, verdicts, report metadata, and the verification stamp each carry real content. A column of invented tolerances or thresholds is forbidden — there is no source-backed numeric `Grenzwert` in the CV or the content collections, so the site shows measured values and their verdicts instead.
- Site copy stays English. German appears only as report furniture (Prüfprotokoll, Prüfgegenstand, Ausgabe), always alongside its English meaning.

**Deliberately undecided (do not invent in future work):**

- A second person (partner) in the bio; the CV mentions relocating with partner, but the site stays single-subject.
- Conference talks, awards, press, named clients beyond Wolters Kluwer and Colgate-Palmolive.
- Testimonials, case studies with real screenshots, or quantified impact claims not already on the CV.
- Pricing / availability windows / response-time SLAs.
- A native iOS or Android app.

## Brand Commitments

- **The inspection-report register is binding.** Warm paper sheet, ink rules, IBM Plex Sans + IBM Plex Mono, blue for a passed verdict and rust for an open one, ruled entries, a measured-values table, and a verification stamp. Three type weights only (400 read / 500 interact / 600 announce). Restrained motion. Future work preserves this form factor unless the user explicitly reopens the brand.
- **Real name and identity.** "Ankit Kumar", handle `i-ankitkumar`. These are the brand; fictional personas are not.
- **Honest voice.** No marketing copy. If a statement is a fact (cert, language level, relocation status), it is stated as a fact. If it is a value claim, it is softened or omitted. Anything still under review carries a `verify` badge.
- **Premium dark + light themes.** Light is the default; dark is co-equal and both are first-class. Both pass WCAG AA contrast.

## Evidence on Hand

- `src/content/experiences/*.md` — three roles, derived from the CV.
- `src/content/projects/*.md` — eleven projects, each with problem/architecture/implementation/results blocks.
- `src/content/certs/*.md` — six certifications, statuses derived from CV.
- `src/content/experiments/*.md` — two AI/MCP experiments, both `confirm: false`.
- `src/content/tools/*.md` — one open-source tool (kittybot), with screenshots in `public/tools/`.
- `public/resume.pdf` — the CV (copied from the live repo).
- `public/photo.jpg` — the photo (copied from the live repo).
- Live surfaces: `github.com/i-ankitkumar` (profile README), `iankitkumar.in` (deeper site), `blog.iankitkumar.in` (writing).

**Absences future work must not fabricate:** case studies with screenshots, named employers beyond Wolters Kluwer and Colgate-Palmolive, named clients, named scale (requests/sec, user counts, cost savings) beyond what the CV already states, awards beyond `Star Performer (Q1 2023)` and `WK ARC certification`, conference talks, press.

## Product Principles

1. **Factual over flattering.** Every claim is verifiable. The design's job is to surface real evidence, not to persuade with invented detail.
2. **Skim-first, depth-on-demand.** The first five seconds must answer the recruiter's question. Richer content only appears when the visitor wants more, and never contradicts the first impression.
3. **One identity, three surfaces.** GitHub profile, iankitkumar.in, and blog must read as the same person. The product truth above the `## Surfaces` line is byte-identical across repos; per-surface detail is intentionally different.
4. **Generated from content, not hand-edited.** Every visible fact traces to a typed content collection. Editing pages directly is wrong; editing content entries and the schema is right. The discipline is what makes the work feel real instead of faked.
5. **Quiet wins on the noise floor.** This is a personal profile, not a marketing site. Restraint is the move; the monochrome typographic aesthetic reads as intentional precisely because it doesn't shout.

## Accessibility & Inclusion

- Light theme: bg `#F8F6EF`, surface `#FCFBF5`, fg `#1C1B16`, fg-soft `#3A382F`, muted `#6E6A5C`, accent `#1B4B8F`, rust `#7C2D12`. Dark theme: bg `#171614`, surface `#201E1A`, fg `#EFEBE0`, fg-soft `#CBC5B7`, muted `#9C9486`, accent `#7FB0E3`, rust `#E08A6E`.
- Measured contrast on the sheet ground: light fg 15.95, fg-soft 10.87, muted 5.01, accent 7.93, rust 8.67; dark fg 15.18, fg-soft 10.51, muted 6.02, accent 7.94, rust 6.91. Every text role clears WCAG AA 4.5:1 on the sheet, the raised surface, and the inset band.
- The rules are hairlines, not text. `--rule` measures 1.61:1 on the sheet and `--rule-soft` 1.24:1; they are decorative separators and never the only thing carrying meaning.
- The two accent hues are verdict colours and are used as such. Blue means a verdict passed, rust means one is still open. Do not use either as a generic link colour without also pairing it with the verdict word.
- Skip link to `#main`. Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`). `aria-current="page"` on the active nav link. `aria-pressed` on the theme toggle.
- `@media (prefers-reduced-motion: reduce)` disables transitions and animations.
- `@media (prefers-color-scheme: dark)` controls the default theme; explicit user choice persists in `localStorage`.
- Copy is in English at a C1 register. Avoid marketing superlatives; favor plain, factual phrasing. Visitors whose first language is not English should not need to fight the copy.
- The `verify` badge on unverified claims is decorative; the underlying text is still readable.
- No flashing or motion in the cards themselves. Reveal-on-scroll uses a single 8px translate and `opacity`; both are disabled under reduced motion.