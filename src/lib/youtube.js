// Reads a channel's public YouTube feed. No API key needed.

const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&apos;": "'" };

// Single pass, so "&amp;quot;" becomes "&quot;" and not '"'.
const decode = (s) => s.replace(/&(?:amp|lt|gt|quot|#39|apos);/g, (m) => ENTITIES[m]);

const pick = (block, tag) => {
  const m = block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  return m ? m[1].trim() : "";
};

export function parseFeed(xml) {
  if (typeof xml !== "string" || !xml.includes("<entry>")) return [];
  return xml
    .split("<entry>")
    .slice(1)
    .map((block) => ({
      id: pick(block, "yt:videoId"),
      title: decode(pick(block, "title")),
      published: pick(block, "published"),
    }))
    .filter((v) => /^[\w-]{11}$/.test(v.id));
}

export async function getLatestVideos(channelId, limit = 3, exclude = []) {
  if (!channelId) return [];
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    return parseFeed(await res.text())
      .filter((v) => !exclude.includes(v.id))
      .slice(0, limit);
  } catch {
    return [];
  }
}
