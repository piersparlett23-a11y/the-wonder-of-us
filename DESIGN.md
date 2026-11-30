# The Wonder of Us — design brief

Read this before any change to the site. It is the standing brief for look, voice and structure. Updated 29 Nov 2026 to match the redesign Piers approved.

## What the site is
A teaching practice site for Piers Parlett, ITM Alexander Technique teacher in Totnes.
- The Merchants House, 10 Town Quay, The Plains, Totnes TQ9 5DW
- Quaker Meeting House, 3 Ticklemore Street, Totnes, Devon TQ9 5EJ

Readers: people with a recurring problem who have tried many things; people who know the Alexander Technique (perhaps from an underwhelming lesson) and have never had an ITM lesson; performers and people who'd like group learning. Traffic comes from poster QR codes (mobile) and Google.

The page's job: show value, show Piers as an experienced teacher, show that the ITM is a different way of learning the work, and intrigue.

## The look
- Paper and ink only: #EEE8DA / #E3DBC8 paper, #1B1916 ink, #4A453D grey. No colour accent.
- Type: EB Garamond for body and headings; IBM Plex Mono for small labels.
- Type-led, high contrast, generous space. Strong headers, short blurbs, little reading.
- No engravings or diagrams for now. One full-width black-and-white photo of Piers teaching. Pencil drawings may be added to the story page later.

## Pages
- `index.html`: Hero ("What would your life be like if, in everything you did, you used just enough effort as was necessary, and no more?") → Who is it for? → The One Thought + "Read Alexander's story" → About Piers → Questions → The Interactive Teaching Method → The Wonder of Us → Bring your cello → "yes, yes, yes!" → Book an Introductory Lesson → footer.
- `story/index.html`: Alexander's story in ten short chapters, as told in the ITM introductory lecture, with Alexander's words from *The Use of the Self*. Alexander was born in 1869 (not 1855).

## Rules
- No prices published. People get in touch.
- No Calendly. Contact is a reveal button: WhatsApp +34 605 297 959, UK 07563 138241. Label: "For info, queries and to book".
- Lessons: introductory 60–75 minutes; regular 45–60 minutes.
- Education, not treatment (ASA). Don't claim to cure or treat conditions. People with diagnosed conditions should keep up their medical care.
- Short quotes only, always credited. Barstow credit: From "An Open Letter from Marjorie Barstow", in Don Weed, *What You Think Is What You Get* (ITM Publications).
- Never invent testimonials, quotes, likenesses or permissions.
- Piers's own wording takes priority. British spelling. No hype, no "journey", no "unlock your potential".

## Working method
- After every visual change, screenshot at 1440px and 390px (`npm run shot`) and check against this brief.
- Deploy via a branch and pull request so each change gets a Netlify preview. Merge to `main` only when Piers approves.
- Domain: thewonderofus.com. Canonical and og:url must match it.
