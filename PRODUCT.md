# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Single primary user (the owner) operating Grey Matter as a personal daily job-search and deep-work cockpit across phone and laptop on `greymatter.isroot.in`.

## Product Purpose

Centralizes daily study roadmaps, ranked job feeds, application tracking, career/technical markdown docs, and a 5,340-item learning archive in one fast, offline-capable web hub.
Success means opening `/` on phone or laptop and immediately seeing today's priorities, checking off deep-work ticks, triaging new job matches into the tracker, and reviewing resumes or docs without friction.

## Positioning

A zero-framework, self-hosted personal operating cockpit backed by a tiny stdlib Python KV and file API with automatic `localStorage` fallback, built specifically around the owner's job-filter, fresher-scrape, and ATS resume pipelines.

## Operating Context

- Used on mobile (one-handed phone checks, safe-area insets, 44px tap targets) and desktop (laptop work sessions).
- Served via nginx + Docker at `https://greymatter.isroot.in` and locally via `http.server` + `api/main.py`.
- External feeders push data into the KV store: `job-filter/publish.py`, `scrape/publish.py`, and `ats-resume-creation-skill/scripts/tracker_push.py`.
- `scrape/report.html` is deployed separately to `/scrape/` via `daily.bat` and is not part of git.

## Capabilities and Constraints

- Six surfaces: `/` (home hub), `/roadmaps/` (daily checklists + API-editable dynamic roadmaps), `/tracker/` (Saved, Applied, OA, Interview, Offer, Rejected pipeline + follow-ups + PDF/DOCX resume viewer), `/jobs/` (merged `jobfilter-jobs-v1` + `jobscrape-jobs-v1` feed with "Add to tracker"), `/docs/` (markdown viewer fetching `./<file>`), and `/archive/` (5,340-item viewer over `results.enriched.jsonl`).
- Preserve all KV keys (`tracker-apps-v1`, `jobfilter-jobs-v1`, `jobscrape-jobs-v1`, roadmap keys), API endpoints (`/health`, `/api/store/<key>`, `/api/files/<name>`), canonical `(company, role)` dedupe logic, and PDF/DOCX resume viewer (`mammoth.min.js` + iframe).
- Static HTML + compiled Tailwind CSS (`npm run build:css`, no `cdn.tailwindcss.com`) + relative asset paths (`../static/...` from subdirs).
- No emojis in UI; use crisp iconography via `pixel-icons.js` or clean inline SVG.
- `api/main.py` remains stdlib-only.

## Brand Commitments

- Name: Grey Matter.
- Scope: Personal daily cockpit only (not a public marketing or recruiter showcase).

## Evidence on Hand

- Existing routes and data: `index.html`, `roadmaps/`, `tracker/`, `jobs/`, `docs/`, `archive/`, `results.enriched.jsonl`, `api/main.py`, `static/js/storage.js`, `static/js/pixel-icons.js`, `static/js/mammoth.min.js`.
- Local font assets in `static/fonts/` (`Geist`, `GeistMono`, `GeistPixel` variants).

## Product Principles

- Operate-first clarity: every surface exists to complete a daily task in seconds, not to advertise.
- Zero data loss: KV store with `localStorage` fallback, additive merges, and intact canonical `(company, role)` dedupe.
- Mobile-ready ergonomics: 44px minimum tap targets, zero horizontal overflow, legible hierarchy on small screens.
- Lean static delivery: compiled Tailwind, no runtime framework bloat, fast first paint.
