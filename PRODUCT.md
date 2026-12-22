# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring engineers evaluating Nabil (Muhammad Nabil Fikri Sudjarpadi Putra) for a role. They arrive at the homepage to judge his fit quickly, so his work experience and résumé are the first evidence they should see and use.

## Product Purpose

Personal developer portfolio and article archive for nabilfikrisp, a full stack developer based in South Jakarta, Indonesia. The site presents who he is, his work experience and education, his skills, his projects, and his blog posts, and gives visitors a résumé to download and ways to reach him. Success means a hiring evaluator can quickly see his experience and open his résumé.

## Positioning

A personal, fully static Next.js portfolio with a markdown-driven blog: posts are plain markdown files in `_posts/` with no database, CMS, or server, rendered at build time and deployed on Cloudflare Pages.

## Operating Context

- Published at https://nabilfikrisp.pages.dev (site metadata in `src/config/site.ts`, links in `src/config/links.ts`).
- Résumé PDF: `public/assets/Resume-M_Nabil_Fikri_S_P-Fullstack_Developer.pdf`.
- Contact email `mnabilfikrisp@gmail.com`; LinkedIn and GitHub profiles are linked from the hero.
- Posts are published by committing a `.md` file and rebuilding.
- Route changes, content rendering, metadata, and static output are governed by `docs/engineering/content-and-seo.md`.

## Capabilities and Constraints

- Homepage sections, in order: Hero (name, title, location, résumé and profile links), About Me, Experience, Skills, Projects.
- Experience timeline lists work history and education; entries carry stated facts only (see Evidence on Hand).
- Projects list links to live demos and source repositories where present.
- Blog index at `/blogs` and per-post pages at `/blogs/[slug]`, with Shiki syntax highlighting.
- Dark/light theme toggle; custom 404 page.
- SEO: sitemap, robots.txt, Open Graph and Twitter cards, JSON-LD structured data, Google Search Console verification.
- Next.js 16 App Router with `output: "export"` (static export to `out/`) and unoptimized images, hosted on Cloudflare Pages.
- Constraints: preserve existing factual claims, visible copy including blog posts, assets, links, public URLs, and the static export. Maintenance keeps the design unchanged unless explicitly authorized.

## Brand Commitments

- Name: nabilfikrisp / Muhammad Nabil Fikri Sudjarpadi Putra.
- Voice in existing copy is first-person and plain ("Currently growing my backend, database, and system design skills.").
- Positioning claims already published: 1+ years of experience building user-focused web applications with React, Next.js, and Express/Nest.js; strength currently in frontend, actively expanding backend, database, and system design skills.
- Assets to preserve: profile picture, company and education images, project screenshots, icons, résumé PDF, blog cover images under `public/assets/`.

## Evidence on Hand

- Work experience (`src/features/portfolio/experience/data.ts`): Datacakra contracted to Bank BTN (Oct 2025 – Present), Octoscript (Oct 2024 – Feb 2025), Dicoding Indonesia (Feb 2024 – Aug 2024), LKP Neo Spectra English (Dec 2023 – Aug 2024 and Feb 2023 – May 2023), PT Docheck Bagi Indonesia (Aug 2023 – Nov 2023), Universitas Padjadjaran (Jul 2023 – Sep 2023), BEM Kema FEB Unpad (Jun 2022 – Sep 2022).
- Published outcome figures from the experience data: toeps.id version 2 scaled to 22,000+ users with 1,500+ monthly sign-ups and 87% of 20,000+ transactions automated; v1 served 20,000+ users; 23 students mentored with 4.8/5 average satisfaction and Best Mentor twice.
- Education: Bachelor of Computer Science, Universitas Padjadjaran (2020 – 2024); MSIB Kampus Merdeka (2023); SMAN 5 Bandung (2017 – 2020).
- Projects (`src/features/portfolio/projects/data.ts`): toeps.id, Twostrap.id, Fullstack Open Course, Yoga GNN, Tripl, Dicoding Forum.
- Blog posts (`_posts/`): hello-world, markdown-based-ssg, syntax-highlight-with-shiki, clean-architecture.
- No invented employer metrics, testimonials, or claims beyond what the source already states.

## Product Principles

- Show work experience and the résumé as the first evidence for hiring evaluators.
- Every claim on the site must be one already published in source content; do not invent metrics or clients.
- Preserve published content, assets, links, and URLs.
- Remain a fully static site deployable on Cloudflare Pages.
