# The Wonder of Us

Single-page website for Piers's Alexander Technique practice (Interactive Teaching Method), taught at The Merchants House, Totnes. Live at `thewonderofus.com`.

## Stack

Plain HTML/CSS/JS — no build step, no dependencies to install. Deploys as-is to any static host.

```
index.html      All page markup and copy
css/style.css   All styling
js/script.js    Nav toggle, scroll header, reveal-on-scroll, Calendly wiring
```

## Booking

Uses [Calendly](https://calendly.com/edoublep/30min):

- A floating "Schedule time with me" badge is embedded sitewide via Calendly's official badge widget snippet.
- Every "Book" CTA on the page (hero, nav, Book a Lesson section, FAQ close, footer) opens the same Calendly link via `Calendly.initPopupWidget`, with a plain link as fallback if the Calendly script hasn't loaded yet.

To change the booking link, update the two URLs (badge `window.onload` script in `index.html`, and `CALENDLY_URL` in `js/script.js`) plus the `href`s on `.js-calendly` elements.

## Local preview

No server required — just open `index.html` in a browser. For a local server (recommended, so relative paths behave exactly as they will in production):

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying

This is a static site — any static host works. A few easy options:

- **Netlify / Vercel**: drag-and-drop the project folder, or connect the git repo. No build command needed; publish directory is the project root.
- **GitHub Pages**: push to a repo, enable Pages on the `main` branch, root directory.
- **Cloudflare Pages**: connect the repo, no build command, output directory `/`.

Once deployed, point the `thewonderofus.com` domain at the host (this step is separate and not yet done).

## Content

All copy is used verbatim from the source brief: Hero, What Is the Alexander Technique, The Interactive Teaching Method (ITM), What Happens in a Lesson, Who Is It For (7 audience cards), About, Book a Lesson, FAQ (14 accordion items), and footer.
