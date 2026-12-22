import { readFileSync } from "node:fs";
import { parseFeed, getLatestVideos } from "../src/lib/youtube.js";

const xml = readFileSync(new URL("./fixtures/feed.xml", import.meta.url), "utf8");

afterEach(() => vi.restoreAllMocks());

test("parses ids, titles and dates in feed order", () => {
  const v = parseFeed(xml);
  expect(v).toHaveLength(4);
  expect(v[0]).toEqual({
    id: "AAAAAAAAAA1",
    title: "Ads & funnels that actually work",
    published: "2026-12-01T17:00:00+00:00",
  });
  expect(v.map((x) => x.id)).toEqual(["AAAAAAAAAA1", "BBBBBBBBB-2", "CCCCCCCCC_3", "DDDDDDDDDD4"]);
});

test("decodes entities once", () => {
  const titles = parseFeed(xml).map((v) => v.title);
  expect(titles[1]).toBe('Why "growth hacks" fail');
  expect(titles[2]).toBe("Building AI agents 🤖 for small business");
  expect(titles[3]).toBe("Literal &quot; stays as text");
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

test("network error returns []", async () => {
  vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("down"));
  expect(await getLatestVideos("UCxxxx")).toEqual([]);
});

test("non-ok response returns []", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(new Response("", { status: 500 }));
  expect(await getLatestVideos("UCxxxx")).toEqual([]);
});

test("limit is applied and the feed url uses the channel id", async () => {
  const spy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(new Response(xml));
  expect(await getLatestVideos("UCxxxx", 3)).toHaveLength(3);
  expect(spy.mock.calls[0][0]).toBe("https://www.youtube.com/feeds/videos.xml?channel_id=UCxxxx");
});

test("excluded ids are skipped and later videos fill the gap", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(new Response(xml));
  const v = await getLatestVideos("UCxxxx", 3, ["AAAAAAAAAA1"]);
  expect(v.map((x) => x.id)).toEqual(["BBBBBBBBB-2", "CCCCCCCCC_3", "DDDDDDDDDD4"]);
});
