# CLAUDE.md — The Wonder of Us

@DESIGN.md

**Read DESIGN.md (imported above) before any change.** It is the standing brief for look, voice, structure and what never to do. If a request conflicts with it, say so before building.

## The site
Plain static HTML/CSS/JS, no build step. `index.html` (markup and copy), `css/style.css`, `js/script.js`. Live at https://thewonderofus.com on Netlify, deployed from GitHub.

## Design references
`reference/` holds the images to compare against: Vesalius plates, font specimens, screenshots of sites Piers likes. Look at the actual files there (open them) rather than working from memory. See `reference/README.md`.

## After every visual change
1. Run `npm run shot` (first time only: `npm install && npx playwright install chromium`).
2. Open the four PNGs it writes to `screenshots/` (1440px and 390px, viewport and full page) and look at them.
3. Check them against DESIGN.md and the images in `reference/`. Fix what's off, re-shoot, and only then call the change done.

To shoot a deploy preview instead of the local files: `npm run shot -- https://deploy-preview-12--<site>.netlify.app`.

## Deploying
- Never push straight to `main`: that deploys to production.
- Work on a branch, push it, and open a pull request. Netlify builds a deploy preview for every PR; share that URL with Piers for review.
- Merge to `main` only when Piers approves.

## Rules that are easy to forget
- Canonical and `og:url` must be `https://thewonderofus.com/` (not wonderofus.com).
- No therapy/treatment claims (ASA). Never invent testimonials, quotes or permissions — leave a visible placeholder.
- British spelling.
