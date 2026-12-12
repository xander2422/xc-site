# Personal Site Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild xc-site as a clean A+B layout (editorial hero, pinned-rail journey) in the "Modern contrast" style, with all copy in one content file, a self-updating YouTube section, and a working lead form that emails Xander.

**Architecture:** Same Next.js 14 App Router project. The single 860-line `page.js` is replaced by one component per section (each with a CSS Module), composed in `page.js`. All copy lives in `src/content.js`. Pure logic (YouTube feed parsing, lead validation) lives in `src/lib/` with Vitest tests; the lead form posts to a server action that sends email through a provider set up via the Vercel Marketplace.

**Tech Stack:** Next.js 14.2, React 18, CSS Modules, `geist` (npm) + `next/font/google` (Instrument Serif), Vitest, Node 24.

**Spec:** `docs/superpowers/specs/2026-12-11-site-redesign-design.md` (read it before starting). Locked mockups: `.superpowers/brainstorm/670-1797057066/content/layout-v3.html` (layout) and `style.html` option B (style).

## Global Constraints

- All work on branch `redesign/modern-contrast`. Never commit to or push `main`. Pushing the branch (for a Vercel preview) needs the owner's go-ahead at that time.
- Colors: bg `#0A0A0A`, text `#F2EFE6`, muted `#7D7B74`, hairline `rgba(242,239,230,.09)`, raised surface `#141413`, accent sage `#B9BC8C` (sparingly). Consulting section inverts: cream `#F2EFE6` bg, `#0A0A0A` text.
- Fonts: Geist (body/UI) via `geist/font/sans`; Instrument Serif (display headings only) via `next/font/google`. Geist is not in Next 14's Google font list, so use the `geist` package.
- Buttons: solid cream, dark text, 6px radius. Secondary actions are text links with an arrow.
- Boxes: only dark stat tiles (`#141413`, 6px radius). Everything else separated by hairlines.
- Motion: only the marquee (~40s loop, faded edges, pause on hover) and the pinned year rail. No cursor glow, parallax, section dots or per-section fade-ins. Under `prefers-reduced-motion: reduce`, the marquee is static and `scroll-behavior` is `auto`.
- Photo: `public/Images/Xander-cayetano-marketer-growth-strategist.jpg` (1080×1440), full 3:4 portrait, never cropped to the head; in the hero it bleeds off the right edge and fades into black on its left side.
- Revvoo appears only as one short chapter line. No "What is Revvoo?" FAQ, no Revvoo in metadata.
- No Nightshift section, no online booking/payment, no third-party embeds loaded on page load.
- No inline style objects in components; use CSS Modules + custom properties from `globals.css`.
- All visible copy comes from `src/content.js`.

## Review Focus

1. **YouTube feed missing, down or malformed** (no channel ID set, network error, non-XML response): the Videos section disappears and the rest of the page renders. Pinned in Task 6.
2. **Visitor submits a bad form** (empty name, invalid email, empty message, unknown topic): inline errors, nothing is sent, typed values stay in the fields. Pinned in Task 7.
3. **Email provider fails or env vars are missing in production**: the visitor sees an error that includes the fallback email (when set), nothing crashes, and the error is logged server-side. Pinned in Task 7.
4. **Bot fills the honeypot field**: no email is sent, but the bot sees the normal success state. Pinned in Task 7.
5. **Video titles with entities or odd characters** (`&amp;`, quotes, emoji) display as text, decoded once, never as raw entities. Pinned in Task 6.

---

### Task 1: Branch, tooling and content module

**Files:**
- Modify: `package.json` (add `geist` dep; `vitest` devDep; `"test": "vitest run"`)
- Create: `vitest.config.mjs`
- Create: `src/content.js`
- Test: `tests/content.test.js`

**Interfaces:**
- Produces: `src/content.js` default-exports `content` with exactly this shape (later tasks read only these keys):

```js
export const TOPICS = [
  { value: "consultation", label: "Consultation ($250)" },
  { value: "marketing", label: "Marketing project" },
  { value: "agents", label: "AI agents" },
  { value: "other", label: "Something else" },
];

const content = {
  meta: { title, description, url: "https://xandercayetano.com" },
  hero: { label: "Marketing · AI agents · California", firstName: "Xander", lastName: "Cayetano",
          intro: "Freelance marketer and founder of Nightshift. I build the marketing and AI systems that help businesses grow.",
          primaryCta: "Book a consultation", secondaryCta: "Read the journey",
          stats: [{ value: "10–30x", label: "ROAS" }, { value: "80+", label: "projects" }, { value: "10+", label: "industries" }] },
  clients: ["Harris Farms", "Creative Electron", "Madera Community College", "Milan Institute", "Hero Ink Tattoo", "Strength Valley"],
  chapters: [ // { id, year, title, body, size: "full" | "short", stats?: [{value,label}], videoId?: string }
    { id: "spark", year: "2019", title: "The spark", size: "full", body: "Studying marketing, sales psychology, and what actually makes businesses grow. Not theory. Real-world, hands-on testing." },
    { id: "consulting", year: "2021", title: "Ten industries, one playbook", size: "full", body: "Launched my consulting practice and worked with businesses across California. Funnels, ads and systems that delivered for clients in 10+ industries.", stats: [{ value: "10–30x", label: "ROAS for clients" }, { value: "80+", label: "projects launched" }] },
    { id: "creative-electron", year: "2024", title: "Creative Electron & beyond", size: "full", body: "Worked with companies like Creative Electron and Harris Farms, building marketing infrastructure that drove measurable growth." },
    { id: "revvoo", year: "2025", title: "Revvoo", size: "short", body: "A short chapter building a product from the playbook." },
    { id: "now", year: "Now", title: "Freelance marketing & Nightshift", size: "full", body: "Freelance marketing for businesses I believe in, and building Nightshift: AI agents we build and manage for your business or personal life." },
  ],
  services: [ // { title, body }; numbering is rendered, not stored
    { title: "Growth strategy", body: "Full-funnel marketing strategy designed to attract, convert, and retain customers predictably." },
    { title: "Paid advertising", body: "High-performance ad campaigns across Meta, Google, and beyond. Built for ROI, not vanity metrics." },
    { title: "Funnels & systems", body: "End-to-end sales funnels, automation, and CRM systems that turn leads into revenue." },
    { title: "Brand & web", body: "Websites, landing pages, and brand identities that look premium and convert." },
    { title: "AI agents", body: "Through Nightshift, we build and manage AI agents for your business or personal life." },
  ],
  youtube: { channelId: "", channelUrl: "" }, // owner fills in; empty = section hidden
  consulting: { label: "Consulting", title: "Pick my brain.", body: "Real, actionable advice from someone who's done it. Honest feedback and a clear plan for your next move.",
                offer: "1-on-1 strategy call", detail: "60 minutes · Video call", price: "$250",
                bullets: ["Growth strategy tailored to your business", "Funnel & campaign audit", "Ad spend optimization", "Clear action plan you can execute immediately"],
                cta: "Book your session" },
  faq: [ // { q, a }: copy the first, second and fourth Q&A verbatim from the old page.js (lines 482, 483, 485), plus:
    { q: "What is Nightshift?", a: "Nightshift is the company I'm building. We design, build and manage AI agents that take work off your plate, for your business or your personal life." },
  ],
  contact: { label: "Contact", title: "The next chapter could include you.", body: "Projects, consultations, AI agents, or just a conversation.",
             submit: "Send message", success: "Thanks, I'll get back to you within a day or two.",
             error: "Something went wrong sending your message.", fallbackEmail: "" }, // owner fills in
  socials: [ { name: "YouTube", url: "" }, { name: "LinkedIn", url: "https://www.linkedin.com/in/xander-cayetano-8a39381b3" }, { name: "Instagram", url: "https://www.instagram.com/xander_cayetano/" } ],
};
export default content;
```

`meta.title`: `"Xander Cayetano | Freelance Marketer & Founder of Nightshift"`. `meta.description`: `"Freelance marketing and AI agents. Systems that help businesses grow, proven across 10+ industries."`

- [ ] **Step 1: Create the branch**

Run: `git switch -c redesign/modern-contrast`
Expected: `Switched to a new branch 'redesign/modern-contrast'`

- [ ] **Step 2: Install tooling**

Run: `npm install geist@^1.7.2 && npm install -D vitest@^3`
Expected: both appear in `package.json`; add `"test": "vitest run"` to scripts. `vitest.config.mjs`: `environment: "node"`, `include: ["tests/**/*.test.js"]`.

- [ ] **Step 3: Write the failing test** `tests/content.test.js`

```js
import content, { TOPICS } from "../src/content.js";
test("chapters: unique ids, exactly one short chapter (revvoo), last is Now", () => {
  const ids = content.chapters.map(c => c.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(content.chapters.filter(c => c.size === "short").map(c => c.id)).toEqual(["revvoo"]);
  expect(content.chapters.at(-1).year).toBe("Now");
});
test("no Revvoo outside its chapter", () => {
  const { chapters, ...rest } = content;
  expect(JSON.stringify(rest)).not.toMatch(/revvoo/i);
});
test("topics include consultation first", () => {
  expect(TOPICS[0].value).toBe("consultation");
});
test("faq has four entries including Nightshift", () => {
  expect(content.faq).toHaveLength(4);
  expect(content.faq.some(f => f.q === "What is Nightshift?")).toBe(true);
});
```

- [ ] **Step 4: Run it, expect FAIL** — `npm test` → fails with module not found.
- [ ] **Step 5: Create `src/content.js`** with the shape above.
- [ ] **Step 6: Run it, expect PASS** — `npm test` → 4 passed.
- [ ] **Step 7: Commit** the spec and plan with this task:

```bash
git add package.json package-lock.json vitest.config.mjs src/content.js tests/content.test.js docs/superpowers
git commit -m "chore: add vitest, geist and content module for redesign"
```

---

### Task 2: Design tokens, fonts, layout and page skeleton

**Files:**
- Rewrite: `src/app/globals.css` (drop DM Sans/Playfair import and the grain overlay)
- Modify: `src/app/layout.js`
- Rewrite: `src/app/page.js` (old content deleted; composes section components)
- Modify: `src/app/opengraph-image.js` (text from `content.meta`; same visual idea with the new palette)

**Interfaces:**
- Consumes: `content.meta`
- Produces: CSS custom properties on `:root`: `--bg --text --muted --line --surface --accent --cream --font-sans --font-display --gutter: clamp(20px,5vw,64px) --maxw: 1200px`. Utility classes in globals: `.container` (max-width `--maxw`, side padding `--gutter`), `.label` (13px, `--muted`, sentence case), `.display` (font `--font-display`, weight 400, letter-spacing -0.015em), `.btn` (solid cream button), `.link-arrow`. Section ids used by nav: `journey`, `services`, `videos`, `faq`, `contact`, with a zero-height `#book` anchor inside contact.

- [ ] **Step 1: Fonts in `layout.js`**: `import { GeistSans } from "geist/font/sans"`; `Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal","italic"], variable: "--font-display" })`. Put both `.variable` classes on `<html>`. Metadata and JSON-LD text come from `content.meta` (jobTitle `"Freelance Marketer"`, no Revvoo).
- [ ] **Step 2: Rewrite `globals.css`** with the tokens and utilities above; `html { scroll-behavior: smooth }` inside `@media (prefers-reduced-motion: no-preference)` only.
- [ ] **Step 3: `page.js`** becomes a server component rendering, in order: `Nav, Hero, Marquee, Journey, Services, Videos, Consulting, Faq, Contact, Footer` (import each from `src/components/`; create each as a stub returning its `<section id>` so the page builds).
- [ ] **Step 4: Verify the build** — `npm run build` → exits 0 with no "Module not found". `npm test` still passes.
- [ ] **Step 5: Verify in the preview**: page loads on the dark background, no console errors, the old cursor glow and section dots are gone.
- [ ] **Step 6: Commit** — `git commit -am "feat: new design tokens, fonts and page skeleton"` (add new stub files first).

---

### Task 3: Nav, Hero and Marquee

**Files:**
- Create: `src/components/Nav.js` + `Nav.module.css` (client component)
- Create: `src/components/Hero.js` + `Hero.module.css`
- Create: `src/components/Marquee.js` + `Marquee.module.css`

**Interfaces:**
- Consumes: `content.hero`, `content.clients`
- Produces: none

- [ ] **Step 1: Nav**: name on the left (text, not the logo image); links Journey, Services, Videos, FAQ (anchor `href="#…"`); right-side `.btn` "Book a call" → `href="#book"`. Transparent at the top, `--bg` at 92% + blur + bottom hairline after 40px scroll. Mobile (<768px): a menu button opens a full-screen list; Escape and link clicks close it; body scroll locked while open; `aria-expanded` on the button.
- [ ] **Step 2: Hero**: two columns (`1.2fr 1fr`) that stretch to the same height. Left: `.label` (with the accent `/` between parts), name in `.display` at `clamp(56px,8vw,112px)` with line-height .9, intro (muted, max ~34ch), `.btn` primary → `#book`, `.link-arrow` "Read the journey ↓" → `#journey`, then the three stat tiles. Right: `next/image` of the photo, `fill`, `object-fit: cover`, `object-position: center top`, `priority`, `sizes="(max-width:768px) 100vw, 45vw"`, with `mask-image: linear-gradient(90deg, transparent 0, #000 30%)`. The column runs to the viewport's right edge. Mobile: photo first at 3:4 with a bottom fade instead of a left one, then the text.
- [ ] **Step 3: Marquee**: "Worked with" label + a window with left/right mask fade; the track renders `clients` twice and animates `translateX(-50%)` over 40s linear infinite; `animation-play-state: paused` on hover; `animation: none` under reduced motion. The second copy gets `aria-hidden="true"`.
- [ ] **Step 4: Verify in the preview** at desktop width, against `style.html` option B: the photo shows head to arms with no head crop and fades into black, and the marquee moves and pauses on hover. At mobile preset (375px): no horizontal scrollbar (`document.documentElement.scrollWidth === innerWidth`), menu opens and closes.
- [ ] **Step 5: Commit** — `git commit -m "feat: nav, hero and client marquee"` (add files).

---

### Task 4: Journey with pinned year rail

**Files:**
- Create: `src/components/Journey.js` + `Journey.module.css` (client component)
- Create: `src/lib/useActiveChapter.js`

**Interfaces:**
- Consumes: `content.chapters`
- Produces: `useActiveChapter(ids: string[]): string` (id of the chapter nearest the viewport's upper third; initial value `ids[0]`)

- [ ] **Step 1: `useActiveChapter`**: one `IntersectionObserver` with `rootMargin: "-35% 0px -55% 0px"` over elements with those ids; updates on intersect; disconnects on unmount.
- [ ] **Step 2: Journey layout**: grid `140px 1fr`. Left rail: `position: sticky; top: 96px`; label "The journey", then one item per chapter (dot + year) linking to `#chapter-<id>`; the active one is `--text` with an accent dot, the rest muted. Right: chapters separated by hairlines. `full` chapters show year/number label, `.display` title ~32px, muted body (max ~60ch), and optional stat tiles and an optional video (use the `VideoCard` from Task 6 once it exists; until then, skip `videoId`). `short` chapters render as one line: title + muted body, smaller padding.
- [ ] **Step 3: Mobile (<768px)**: rail hidden; each chapter shows its year label inline.
- [ ] **Step 4: Verify in the preview**: scrolling through the journey keeps the rail pinned and moves the highlight 2019 → Now in order; clicking a year scrolls to that chapter; Revvoo is visibly the smallest chapter.
- [ ] **Step 5: Commit** — `git commit -m "feat: journey with pinned year rail"` (add files).

---

### Task 5: Services, Consulting, FAQ and Footer

**Files:**
- Create: `src/components/Services.js`, `Consulting.js`, `Faq.js`, `Footer.js`, each with a `.module.css`

**Interfaces:**
- Consumes: `content.services`, `content.consulting`, `content.faq`, `content.socials`
- Produces: none

- [ ] **Step 1: Services**: split layout (`1fr 1.6fr`): left `.label` "What I do" + `.display` "Systems that drive revenue."; right, numbered rows (`01`… generated from the index) as a grid `40px 1fr 1.5fr` with hairlines between and below. No cards.
- [ ] **Step 2: Consulting**: full-bleed cream section (`--cream` bg, `--bg` text). Left: label, `.display` title ~48px, body. Right: an offer panel with a 1px dark hairline border (the one bordered box on the page): offer + detail, price in `.display`, bullets with a dash, then a dark button (`--bg` bg, cream text) linking to `#book`.
- [ ] **Step 3: FAQ**: split layout. Each item is a native `<details>`/`<summary>` (accessible by default); the `+` rotates to `×` when open; answers muted.
- [ ] **Step 4: Footer**: hairline top; `© {new Date().getFullYear()} Xander Cayetano`; socials, skipping any with an empty `url`; external links `target="_blank" rel="noopener noreferrer"`.
- [ ] **Step 5: Verify in the preview**: consulting is the only cream section, FAQ items open and close with the keyboard (Tab + Enter), and YouTube is absent from the footer while its URL is empty.
- [ ] **Step 6: Commit** — `git commit -m "feat: services, consulting, faq and footer"` (add files).

---

### Task 6: YouTube feed and Videos section

**Files:**
- Create: `src/lib/youtube.js`
- Create: `src/components/Videos.js` (async server component) + `Videos.module.css`
- Create: `src/components/VideoCard.js` (client) + `VideoCard.module.css`
- Test: `tests/youtube.test.js`, fixture `tests/fixtures/feed.xml` (a trimmed real-format YouTube Atom feed with 4 entries, one title containing `&amp;` and one with `&quot;`)

**Interfaces:**
- Produces:
  - `parseFeed(xml: string): Array<{ id: string, title: string, published: string }>` (newest first, as in the feed; returns `[]` for input with no `<entry>`)
  - `getLatestVideos(channelId: string, limit = 3): Promise<Array<…same…>>` (returns `[]` when `channelId` is empty, the fetch throws, or the response is not ok; fetch uses `{ next: { revalidate: 3600 } }`)
  - `<VideoCard id title size="large" | "small" />`: shows `https://i.ytimg.com/vi/<id>/hqdefault.jpg` and a play mark; on click, swaps to an `<iframe src="https://www.youtube-nocookie.com/embed/<id>?autoplay=1">` with `title`, `allow="autoplay; encrypted-media; picture-in-picture"`, `allowFullScreen`

- [ ] **Step 1: Write the failing tests**

```js
import { parseFeed, getLatestVideos } from "../src/lib/youtube.js";
import { readFileSync } from "node:fs";
const xml = readFileSync(new URL("./fixtures/feed.xml", import.meta.url), "utf8");

test("parses ids, titles and dates in feed order", () => {
  const v = parseFeed(xml);
  expect(v).toHaveLength(4);
  expect(v[0]).toEqual({ id: expect.stringMatching(/^[\w-]{11}$/), title: expect.any(String), published: expect.any(String) });
});
test("decodes entities once", () => {
  const titles = parseFeed(xml).map(v => v.title).join(" ");
  expect(titles).toContain("&"); expect(titles).toContain('"');
  expect(titles).not.toMatch(/&amp;|&quot;/);
});
test("garbage in, empty out", () => {
  expect(parseFeed("<html>nope</html>")).toEqual([]);
  expect(parseFeed("")).toEqual([]);
});
test("empty channel id returns [] without fetching", async () => {
  const spy = vi.spyOn(globalThis, "fetch");
  expect(await getLatestVideos("")).toEqual([]);
  expect(spy).not.toHaveBeenCalled();
});
test("network error or non-ok response returns []", async () => {
  vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("down"));
  expect(await getLatestVideos("UCxxxx")).toEqual([]);
  vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(new Response("", { status: 500 }));
  expect(await getLatestVideos("UCxxxx")).toEqual([]);
});
test("limit is applied", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(new Response(xml));
  expect(await getLatestVideos("UCxxxx", 3)).toHaveLength(3);
});
```

(Restore mocks in `afterEach(() => vi.restoreAllMocks())`.)

- [ ] **Step 2: Run, expect FAIL** — `npm test -- youtube` → module not found.
- [ ] **Step 3: Implement `src/lib/youtube.js`**: split on `<entry>`, read `<yt:videoId>`, `<title>`, `<published>` with regexes (no XML dependency); decode `&amp; &lt; &gt; &quot; &#39;` in a single pass so `&amp;quot;` becomes `&quot;`, not `"`.
- [ ] **Step 4: Run, expect PASS** — `npm test -- youtube` → 6 passed.
- [ ] **Step 5: Videos + VideoCard**: `Videos` calls `getLatestVideos(content.youtube.channelId, 3)` and returns `null` when the result is empty (the whole section, heading included, disappears). Layout: header row (label "On YouTube", `.display` "Latest videos", "Subscribe →" to `channelUrl`), then a grid `2fr 1fr 1fr` (mobile: first large, the others in two columns). Use `VideoCard` in the Journey too wherever a chapter has a `videoId`.
- [ ] **Step 6: Verify in the preview**: with `channelId` empty, there's no Videos section and no console error. Temporarily set any public channel id: three thumbnails render, and clicking one plays the video in place, with no youtube.com requests before the click (check network requests). Revert the temporary id.
- [ ] **Step 7: Commit** — `git commit -m "feat: self-updating YouTube section with click-to-load player"` (add files).

---

### Task 7: Lead form (validation, server action, form UI)

**Files:**
- Create: `src/lib/lead.js`
- Create: `src/lib/mailer.js` (stub this task: `sendLeadEmail` throws `new Error("mailer not configured")`; Task 8 implements it)
- Create: `src/app/actions.js` (`"use server"`)
- Create: `src/components/Contact.js` + `Contact.module.css`, `src/components/ContactForm.js` (client)
- Test: `tests/lead.test.js`, `tests/actions.test.js`

**Interfaces:**
- Consumes: `TOPICS`, `content.contact`
- Produces:
  - `validateLead(input: { name, email, message, topic, company }): { ok: true, data: { name, email, message, topic } } | { ok: false, errors: { name?, email?, message?, topic? } }`. Values are trimmed. Rules: name 1–100 chars; email matches `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` and ≤ 200; message 1–5000; topic must be a `TOPICS` value. `company` is the honeypot and is ignored by validation.
  - `topicFromHash(hash: string): string | null`: `"#book"` → `"consultation"`, anything else → `null`
  - `sendLeadEmail(data: { name, email, message, topic }): Promise<void>` (throws on failure)
  - `submitLead(prevState, formData: FormData): Promise<{ status: "idle" | "success" | "invalid" | "error", errors?: object, values?: object }>`

- [ ] **Step 1: Write the failing tests** `tests/lead.test.js`

```js
import { validateLead, topicFromHash } from "../src/lib/lead.js";
const good = { name: " Ana ", email: "ana@shop.com", message: "Need ads help", topic: "marketing", company: "" };
test("valid lead is trimmed and ok", () => {
  expect(validateLead(good)).toEqual({ ok: true, data: { name: "Ana", email: "ana@shop.com", message: "Need ads help", topic: "marketing" } });
});
test.each([
  [{ name: "" }, "name"], [{ email: "ana@" }, "email"], [{ message: "   " }, "message"],
  [{ topic: "crypto" }, "topic"], [{ message: "x".repeat(5001) }, "message"],
])("rejects %o", (patch, field) => {
  const r = validateLead({ ...good, ...patch });
  expect(r.ok).toBe(false); expect(r.errors[field]).toEqual(expect.any(String));
});
test("hash preset", () => {
  expect(topicFromHash("#book")).toBe("consultation");
  expect(topicFromHash("#faq")).toBeNull();
});
```

`tests/actions.test.js` (mock the mailer with `vi.mock("../src/lib/mailer.js")`):

```js
const fd = (o) => { const f = new FormData(); Object.entries(o).forEach(([k, v]) => f.set(k, v)); return f; };
const good = { name: "Ana", email: "ana@shop.com", message: "Hi", topic: "consultation", company: "" };
test("success sends one email", async () => {
  sendLeadEmail.mockResolvedValueOnce();
  expect((await submitLead(null, fd(good))).status).toBe("success");
  expect(sendLeadEmail).toHaveBeenCalledWith({ name: "Ana", email: "ana@shop.com", message: "Hi", topic: "consultation" });
});
test("invalid returns errors and the typed values, sends nothing", async () => {
  const r = await submitLead(null, fd({ ...good, email: "nope" }));
  expect(r.status).toBe("invalid"); expect(r.errors.email).toBeTruthy(); expect(r.values.message).toBe("Hi");
  expect(sendLeadEmail).not.toHaveBeenCalled();
});
test("honeypot filled: fake success, nothing sent", async () => {
  expect((await submitLead(null, fd({ ...good, company: "Spam Inc" }))).status).toBe("success");
  expect(sendLeadEmail).not.toHaveBeenCalled();
});
test("mailer failure returns error, does not throw", async () => {
  sendLeadEmail.mockRejectedValueOnce(new Error("provider down"));
  const r = await submitLead(null, fd(good));
  expect(r.status).toBe("error"); expect(r.values.name).toBe("Ana");
});
```

(`beforeEach(() => vi.clearAllMocks())`.)

- [ ] **Step 2: Run, expect FAIL** — `npm test` → lead/actions modules missing.
- [ ] **Step 3: Implement** `lead.js`, the `mailer.js` stub, and `submitLead` in `actions.js` (honeypot check first; then validate; then `sendLeadEmail` inside try/catch with `console.error` on failure).
- [ ] **Step 4: Run, expect PASS** — `npm test` → all green.
- [ ] **Step 5: Contact + ContactForm UI**: split layout (label, `.display` title, body | form). `<span id="book" />` sits at the top of the section. The form uses `useFormState(submitLead, { status: "idle" })` (React 18 / Next 14 API) and `useFormStatus` for a "Sending…" disabled button. Fields: name, email, topic `<select>` from `TOPICS`, message `<textarea>`, and a honeypot `company` input that is visually hidden (off-screen, `tabIndex={-1}`, `autoComplete="off"`, `aria-hidden`). Underline-style inputs on hairlines; every field has a `<label>`. Inline errors use `aria-describedby`. On `success`, replace the form with `content.contact.success`. On `error`, show `content.contact.error` plus "Email me at <fallbackEmail>" when set. Keep typed values on `invalid` or `error` (`defaultValue` from `state.values`). On mount and on `hashchange`, `topicFromHash(location.hash)` presets the topic.
- [ ] **Step 6: Verify in the preview**: "Book a call", "Book a consultation" and "Book your session" each land on the form with "Consultation ($250)" selected; submitting empty shows inline errors; a valid submit shows the error state (the mailer stub throws), with values kept.
- [ ] **Step 7: Commit** — `git commit -m "feat: lead form with validation, honeypot and server action"` (add files).

---

### Task 8: Email delivery through the Vercel Marketplace

**Files:**
- Modify: `src/lib/mailer.js`
- Modify: `package.json` (provider SDK if one is used)
- Create: `.env.example` (variable names only, no values)

**Interfaces:**
- Consumes: `sendLeadEmail` signature from Task 7 (unchanged)
- Env: `LEAD_TO_EMAIL` (Xander's inbox) plus whatever key(s) the provider integration sets; read from `process.env` only.

- [ ] **Step 1: Load the `vercel:marketplace` skill and follow it** to pick and provision a transactional email provider for this project. Provisioning, account creation, terms and any paid plan need the owner's explicit OK at that moment.
- [ ] **Step 2: Implement `sendLeadEmail`**: subject `New lead: <topic label> from <name>`; plain-text body with name, email, topic label and message; `reply-to` set to the visitor's email so Xander can just hit Reply. Throw if any required env var is missing.
- [ ] **Step 3: Pull env vars locally** (`vercel env pull` per the `vercel:env` skill) and record the variable names in `.env.example`.
- [ ] **Step 4: Run the tests** — `npm test` → still green (the mailer stays mocked in the action tests).
- [ ] **Step 5: Real send check in the preview**: submit the form with topic "AI agents" → success state; the owner confirms the email arrived, the subject says "AI agents" and Reply goes to the visitor's address.
- [ ] **Step 6: Commit** — `git commit -m "feat: deliver leads by email"` (add `src/lib/mailer.js package.json package-lock.json .env.example`; never `.env*` with values).

---

### Task 9: Responsive and accessibility pass, cleanup, preview

**Files:**
- Modify: any component CSS as needed
- Delete: `public/logo-cream.png.webp` and other assets no longer referenced (check with a search before deleting)

- [ ] **Step 1: Cleanup**: search `src/` for `cursor`, `parallax`, `section-indicator`, `DM Sans`, `Playfair`, `Revvoo` (only `content.js`'s chapter may match) → no other hits.
- [ ] **Step 2: Responsive check** at 375, 768, 1280 and 1600px in the preview: no horizontal overflow (`scrollWidth === innerWidth`) at each width, the hero photo never shows a cropped head, and split sections stack under 768px.
- [ ] **Step 3: Accessibility check**: tab through the whole page; every interactive element shows a visible focus ring (2px accent outline, offset 3px); one `<h1>` (the name); section headings are `<h2>`; images have alt text; with reduced motion emulated, the marquee is still.
- [ ] **Step 4: Production build** — `npm run build && npm test` → both exit 0.
- [ ] **Step 5: Commit** — `git commit -am "chore: responsive, a11y and cleanup pass"`.
- [ ] **Step 6: Preview deploy (owner go-ahead first)**: ask the owner, then `git push -u origin redesign/modern-contrast`. Vercel builds a preview URL; share it. Do not merge: production waits for the owner's approval and content pass (spec, "Release").

---

## Owner inputs still needed (not blocking the build)

- YouTube channel ID and channel URL → `content.youtube`, YouTube social URL
- Fallback contact email → `content.contact.fallbackEmail`
- Final copy and chapter years (content pass)
