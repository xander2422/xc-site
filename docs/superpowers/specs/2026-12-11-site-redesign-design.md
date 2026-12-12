# Personal Site Redesign — Design

**Date:** 2026-12-11
**Status:** Draft, awaiting owner approval
**Mockups:** `.superpowers/brainstorm/670-1797057066/content/` (`layout-v3.html` is the locked layout, `style.html` option B is the locked style)

## Intent

Xander's site (xc-site, Next.js on Vercel) is a dark, cream-on-black personal site that now reads as AI-generated: centered serif hero, tracked uppercase eyebrows, cursor glow, a dot section indicator, identical fade-ins on every section, boxed cards everywhere, generic copy. He wants the same concept and feel (dark, cream, editorial serif, premium) with a much cleaner layout and better visual details.

The site is a **portfolio and biography of his work journey**, not life story, that **leads people to want to talk to him**. It also sells a **$250 1-on-1 consultation**.

What he does now: **freelance marketing** and **Nightshift**, a company that builds and manages AI agents for businesses and personal life, as a service. Nightshift has no site of its own and lives on this one. **Revvoo** was a short past chapter and must stay small.

## Goals

- A layout that feels designed by a person: left-aligned, asymmetric, restrained, few boxes, one expressive interaction.
- Journey of his work as the spine of the page.
- Keep all the old site's sections: services, consultation, FAQ, contact, client list.
- YouTube section that updates by itself when he uploads.
- All copy editable in one content file, so his separate content pass drops in without touching layout code.

## Non-goals

- Final copy. He is writing content separately; build with current copy plus placeholders.
- Portfolio case studies (deferred by owner).
- A separate Nightshift site, or a Nightshift section on this one (for now).
- Online booking or payment on the site. Leads come through the form.
- LinkedIn feed (he meant YouTube).

## Anti-goals (failure even if it works)

- Anything that reads as templated or AI-made: centered everything, effects on every section, glow, card grids, tracked uppercase labels on every heading.
- Revvoo presented as the headline or current focus.
- A slow page: no heavy third-party widgets, no YouTube player loaded per video on page load.

## Locked decisions (owner chose these)

**Layout (mockup `layout-v3.html`), top to bottom:**
1. Nav: name left; Journey, Services, Videos, FAQ; "Book a call" on the right.
2. Hero: label, large name, short intro, primary "Book a consultation" button + "Read the journey ↓" link. Photo on the right.
3. "Worked with" client row as a **slow moving marquee**: about 40s per loop, faded edges, pauses on hover, static under `prefers-reduced-motion`. Clients: Harris Farms, Creative Electron, Madera Community College, Milan Institute, Hero Ink Tattoo, Strength Valley.
4. Journey: year rail on the left that **stays pinned while chapters scroll** and highlights the current chapter. Chapters hold their own proof (stats, a video). Chapters: The spark → Consulting (10+ industries, 10–30x ROAS, 80+ projects) → Creative Electron → Revvoo (one short line only) → Now: freelance marketing + Nightshift.
5. What I do: numbered rows, not cards. Growth strategy, Paid advertising, Funnels & systems, Brand & web, plus **AI agents (Nightshift)**.
6. YouTube: latest videos, one large and two small, "Subscribe →" link.
7. Consulting "Pick my brain": the **only cream section** on the page. $250, 60 min video call, four bullets, "Book your session".
8. FAQ: accordion. Keep "How soon can I see results?", "What makes you different from agencies?", "Who is the consultation for?"; replace "What is Revvoo?" with "What is Nightshift?".
9. Contact: "The next chapter could include you." **A lead form** (owner chose this over direct booking): name, email, message, plus a topic choice (Consultation ($250) / Marketing project / AI agents / Something else). This is the single way in for everything, Nightshift included. Nightshift gets **no section of its own** for now (owner decision).
10. Footer: © year, YouTube, LinkedIn, Instagram.

**Style (mockup `style.html`, option B "Modern contrast"):**
- Fonts: **Geist** for body/UI, **Instrument Serif** for display headings.
- Colors: background `#0A0A0A`, text `#F2EFE6`, muted text `#7D7B74`, hairlines at about 9% of text color, raised surfaces `#141413`, **sage accent `#B9BC8C`** used sparingly (labels, separators, small marks). Consulting section inverts to cream background with dark text.
- Photo: full 3:4 portrait (`public/Images/Xander-cayetano-marketer-growth-strategist.jpg`, 1080×1440), in color, **bleeding off the right edge and fading into the black** on its left side. Never cropped to the head.
- Buttons: solid cream with dark text, 6px radius. Secondary actions as plain text links with arrow.
- Boxes: only soft dark tiles for stats; everything else separated by hairlines.
- Motion: the marquee and the pinned year rail only, plus a single gentle reveal at most. No cursor effects, no section dots.

**Hero copy direction:** label "Marketing · AI agents · California"; intro along the lines of "Freelance marketer and founder of Nightshift. I build the marketing and AI systems that help businesses grow." Final words come from the owner's content pass.

## Approaches considered

1. **Rebuild inside the existing Next.js 14 project (chosen).** New components and a CSS file with design tokens, content in one data module, same repo and Vercel deploy. Clean structure, low risk, no visible downside.
2. **Restyle the current `page.js` in place.** Rejected: an 860-line single file of inline styles; its structure is what produces the templated feel, and content would stay tangled with layout.
3. **Upgrade framework (newer Next.js, Tailwind) while redesigning.** Rejected: adds migration risk and scope with nothing the owner would see.

## Technical shape (builder's calls unless noted)

- Next.js 14 App Router, existing project. Keep `layout.js` metadata, `robots.js`, `sitemap.js`, `opengraph-image.js`; update metadata text (drop Revvoo, add Nightshift).
- Fonts via `next/font` (Geist and Instrument Serif from Google Fonts), not `<link>` tags.
- Styling: plain CSS with custom properties for the tokens above (CSS Modules or one global stylesheet, builder's call). No inline style objects.
- **All copy in one module** (for example `src/content.js`): hero, clients, chapters (year, title, body, optional stats, optional video id), services, consult details, FAQ, socials. Components only render it.
- **YouTube:** server-side fetch of the channel's public RSS feed (`https://www.youtube.com/feeds/videos.xml?channel_id=…`), revalidated about hourly. No API key. Render thumbnails; load the real player (`youtube-nocookie.com`) only on click. If the feed fails, hide the section rather than break the page.
- Pinned year rail: CSS `position: sticky` plus an IntersectionObserver to highlight the active chapter. On mobile, the rail collapses into a year label at the top of each chapter.
- Responsive: mockups are desktop. On mobile, the hero stacks with the photo first or after the intro (builder's call), and split sections stack.
- Accessibility: semantic headings, real buttons and links, FAQ as an accessible accordion, visible focus states, respect reduced motion.
- Remove leftovers from the old design: cursor glow, section indicator, parallax.

## Release (my call)

Built on a feature branch, never directly on `main`. The owner reviews it on a Vercel preview URL and approves before anything merges. Production waits for the owner's content pass, so placeholders can stay visibly marked during development. Sections with missing data (YouTube with no channel ID, chapters without stats or videos) render cleanly without those parts.

## Lead form (fixes today's dead buttons)

On the live site, "Book your session" and the contact form currently do nothing. In the redesign:
- "Book a call" (nav), "Book a consultation" (hero) and "Book your session" (consulting) all scroll to the contact form with the topic preset to **Consultation ($250)**.
- Submitting sends the lead to Xander's email from the server (Next.js server action). The visitor sees a clear success state ("Thanks, I'll get back to you within a day or two") or an error with a fallback email address.
- The email-sending service is provisioned during the build through the Vercel Marketplace (builder loads the `marketplace` skill first). Credentials live in Vercel environment variables, never in code.
- Basic spam protection: a hidden honeypot field and server-side validation.
- Xander follows up by replying, and sends his own payment or scheduling link for consultations.

## Open items

- **YouTube channel ID**: owner to provide. Section hidden until set.
- **Chapter years and order**: placeholders (2019, 2021, 2024, 2025, Now) until the owner's content pass.
- **Final copy**: owner is writing it separately.
