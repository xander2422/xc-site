import { existsSync } from "node:fs";
import content, { TOPICS } from "../src/content.js";

test("chapters: unique ids, exactly one short chapter (revvoo), last is Now", () => {
  const ids = content.chapters.map((c) => c.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(content.chapters.filter((c) => c.size === "short").map((c) => c.id)).toEqual(["revvoo"]);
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
  expect(content.faq.some((f) => f.q === "What is Nightshift?")).toBe(true);
});

test("consultation explains how booking works", () => {
  expect(content.consulting.steps).toHaveLength(3);
  expect(content.consulting.cta).toBe("Request a session");
  expect(content.contact.consultNote).toMatch(/payment link/);
});

test("middle of the page stays short and scannable", () => {
  expect(content.statement.lead).toBeTruthy();
  expect(content.statement.em).toBeTruthy();
  content.chapters.forEach((c) => expect(c.body.length).toBeLessThanOrEqual(115));
  content.services.forEach((s) => expect(s.body.length).toBeLessThanOrEqual(50));
});

test("the story runs from the first commission to now", () => {
  expect(content.chapters[0].title).toBe("The first commission");
  expect(content.chapters[0].body).toMatch(/\$13\.99/);
  expect(content.chapters).toHaveLength(8);
  expect(content.chapters.at(-1).body).toMatch(/Briant Ruiz/);
  expect(content.statement.lead).toMatch(/\$13\.99/);
  expect(content.clients).toEqual(expect.arrayContaining(["Harris Ranch Farms", "Monochrome Tattoo Studio"]));
});

test("services read as a growth operator's full stack", () => {
  expect(content.hero.label[0]).toBe("Growth operator");
  expect(content.services.map((s) => s.title)).toEqual([
    "Growth strategy",
    "Paid ads",
    "Content & video",
    "Funnels & sales",
    "Web & brand",
    "AI agents",
  ]);
});

test("Full circle shows the Harris Ranch films, Closing Remarks first", () => {
  const { videos } = content.chapters.find((c) => c.id === "harris-ranch");
  expect(videos).toEqual([
    { id: "niqSxNwpLpA", title: "Closing Remarks" },
    { id: "HN58hI7Q0Wo", title: "Fashionably Fast" },
  ]);
  videos.forEach((v) => expect(v.id).toMatch(/^[\w-]{11}$/));
});

test("Creative Electron's customers are not named", () => {
  const all = JSON.stringify(content);
  expect(all).not.toMatch(/\b(Apple|SpaceX|LEGO)\b/i);
  expect(all).toMatch(/Fortune 500/);
});

test("the first camera chapter shows the first shoot; every photo exists and is described", () => {
  const photos = content.chapters.flatMap((c) => c.photos ?? []);
  expect(content.chapters.find((c) => c.id === "camera").photos[0].src).toBe("/journey/first-shoot.jpg");
  photos.forEach((p) => {
    expect(existsSync(new URL(`../public${p.src}`, import.meta.url))).toBe(true);
    expect(p.alt.length).toBeGreaterThan(10);
    expect(p.width && p.height).toBeTruthy();
  });
});

test("San Diego chapter shows the two vertical Creative Electron shorts", () => {
  const { videos } = content.chapters.find((c) => c.id === "san-diego");
  expect(videos).toEqual([
    { id: "6frPpPcm7qQ", title: "Real vs. fake iPhone, X-rayed", vertical: true },
    { id: "H_KArr1zguo", title: "PS1 vs. PS5: what changed inside", vertical: true },
  ]);
});

test("headline numbers", () => {
  expect(content.statement.em).toBe("to $600K in client revenue.");
  expect(content.chapters.at(-1).stats.map((s) => s.value)).toEqual(["$300K", "$12K"]);
});

test("contact section points at the Fillout form", () => {
  expect(content.contact.filloutId).toBe("5BmyyLvD2ius");
});
