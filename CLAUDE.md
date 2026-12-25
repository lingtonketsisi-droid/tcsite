# tcsite — Tranquility Clinic

Operational workflow lives in `implementation_workflow.md` — read that before starting work.

## What this is

Static HTML/CSS/JS brochure site for Tranquility Clinic (rehab/medical). No build step, no backend, no package manager. Vercel deploys straight from `main`.

## Brand

- Teal `#1a4d4d`, gold `#c5a059`
- Headings: Playfair Display; body: Outfit
- CSS custom properties already defined in `style.css` — reuse them, don't hardcode new color/spacing values
- No em dashes in any client-facing copy (docs, UI copy, comments visible to the client)

## File map

- `index.html`, `about.html`, `contact.html`, `services.html`, `resources.html` — core pages
- `discovery-health-rehab-coverage.html`, `fedhealth-rehab-coverage.html`, `gems-medical-aid-rehab-benefits.html`, `inpatient-vs-outpatient.html`, `managing-triggers.html`, `pmb-substance-abuse.html` — article pages
- `style.css` — shared styles; many pages still have inline `style=""` overrides that should migrate into named classes over time
- `script.js` — shared behavior (nav, mobile menu, animations)
- `images/` — site images; keep originals alongside any WebP conversions

## Rules

- Never commit to `main` directly; use feature branches
- Keep desktop (1024px+) visually identical unless a change is explicitly scoped to include it
- Contact form (`contact.html`) is non-functional by design (`action="#"`) until POPIA consent + a recipient are agreed with Johan — see "Open issues" in `implementation_workflow.md`
- No build/test tooling exists; verification is manual (responsive screenshots, Lighthouse, link checks) — see `implementation_workflow.md`

## Session start

Run `git status` and `git log --oneline -5` to see current branch/state, then read `implementation_workflow.md`.
