import puppeteer from "@cloudflare/puppeteer";

const YT_FEED = "https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH7zGHhmGlkoaEtG-ShNotfQ";
const REELS_URL = "https://www.instagram.com/atlanta_dhamaka_events/reels/";

const jsonHeaders = {
  "content-type": "application/json; charset=utf-8",
  "access-control-allow-origin": "*",
  "cache-control": "public, max-age=300",
};

function cardTitle(title) {
  const text = title
    .replace(/@\s*AtlantaDhamaka/gi, " ")
    .replace(/to book ur events with us/gi, "")
    .replace(/943[\s-]*238[\s-]*5942/g, "")
    .replace(/\p{Extended_Pictographic}/gu, "")
    .replace(/\p{Sk}/gu, "")
    .replace(/\p{Cf}/gu, "")
    .replace(/\s+/g, " ")
    .replace(/^[\s-]+|[\s-]+$/g, "");
  return text || title;
}

function decode(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

async function readFeeds(env) {
  const raw = await env.FEEDS.get("social");
  if (!raw) {
    return {
      updated: null,
      shorts: [],
      reels: [],
      instagram: { followers: "1,299", following: "132", posts: "245" },
    };
  }
  return JSON.parse(raw);
}

async function fetchShorts() {
  const response = await fetch(YT_FEED, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!response.ok) throw new Error("YouTube feed " + response.status);
  const xml = await response.text();
  const shorts = [];
  for (const entry of xml.split("<entry>").slice(1)) {
    const id = (entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1];
    const title = (entry.match(/<title>([^<]*)<\/title>/) || [])[1];
    const published = (entry.match(/<published>([^<]+)<\/published>/) || [])[1];
    if (!id || !title) continue;
    shorts.push({ id, title: cardTitle(decode(title)), published });
    if (shorts.length === 8) break;
  }
  if (shorts.length < 8) throw new Error("YouTube feed returned " + shorts.length + " shorts");
  return shorts;
}

async function saveReel(env, id, src) {
  const response = await fetch(src, {
    headers: {
      Referer: "https://www.instagram.com/",
      "User-Agent": "Mozilla/5.0",
    },
  });
  if (!response.ok) throw new Error("thumbnail " + response.status);
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength < 1000) throw new Error("thumbnail too small");
  await env.FEEDS.put("reel:" + id, bytes);
}

async function fetchInstagram(env, previous) {
  const alts = {};
  for (const reel of previous.reels || []) alts[reel.id] = reel.alt;
  const browser = await puppeteer.launch(env.BROWSER);
  try {
    const page = await browser.newPage();
    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"
    );
    await page.goto(REELS_URL, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForSelector('a[href*="/atlanta_dhamaka_events/reel/"]', { timeout: 20000 });
    const found = await page.evaluate(() => {
      const seen = new Set();
      const reels = [];
      for (const link of document.querySelectorAll('a[href*="/atlanta_dhamaka_events/reel/"]')) {
        const match = (link.getAttribute("href") || "").match(/reel\/([A-Za-z0-9_-]+)/);
        if (!match || seen.has(match[1])) continue;
        seen.add(match[1]);
        let src = "";
        const image = link.querySelector("img");
        if (image && image.src) src = image.src;
        const styled = link.querySelector("[style*='background-image']");
        if (!src && styled) {
          const bg = /url\(["']?(.*?)["']?\)/.exec(styled.getAttribute("style") || "");
          if (bg) src = bg[1];
        }
        reels.push({ id: match[1], src });
        if (reels.length === 8) break;
      }
      const description = document.querySelector('meta[property="og:description"]');
      return { reels, statsText: description ? description.content : "" };
    });
    if (!found.reels || found.reels.length < 8) {
      throw new Error("Instagram page listed " + ((found.reels && found.reels.length) || 0) + " reels");
    }
    const reels = [];
    for (const item of found.reels) {
      if (!item.src) throw new Error(item.id + " had no thumbnail");
      try {
        await saveReel(env, item.id, item.src);
      } catch (error) {
        const existing = await env.FEEDS.get("reel:" + item.id);
        if (!existing) throw new Error(item.id + " thumbnail: " + error.message);
      }
      reels.push({
        id: item.id,
        alt: alts[item.id] || "Atlanta Dhamaka Events reel",
      });
    }
    const match = found.statsText.match(/([\d,]+) Followers, ([\d,]+) Following, ([\d,]+) Posts/);
    const instagram = match
      ? { followers: match[1], following: match[2], posts: match[3] }
      : previous.instagram;
    return { reels, instagram };
  } finally {
    await browser.close();
  }
}

async function refresh(env) {
  const previous = await readFeeds(env);
  const next = {
    updated: new Date().toISOString(),
    shorts: previous.shorts,
    reels: previous.reels,
    instagram: previous.instagram,
  };
  const notes = [];
  try {
    next.shorts = await fetchShorts();
    notes.push("youtube " + next.shorts.map((item) => item.id).join(", "));
    await env.FEEDS.put("social", JSON.stringify(next));
  } catch (error) {
    notes.push("youtube kept previous: " + error.message);
  }
  try {
    const instagram = await fetchInstagram(env, previous);
    next.reels = instagram.reels;
    if (instagram.instagram) next.instagram = instagram.instagram;
    notes.push("instagram " + next.reels.map((item) => item.id).join(", "));
  } catch (error) {
    notes.push("instagram kept previous: " + error.message);
  }
  await env.FEEDS.put("social", JSON.stringify(next));
  return { notes, updated: next.updated };
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: jsonHeaders });
}

export default {
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(refresh(env));
  },

  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET, POST, OPTIONS",
          "access-control-allow-headers": "x-refresh-token",
        },
      });
    }
    if (url.pathname === "/feeds") {
      const body = await env.FEEDS.get("social");
      return new Response(body || "{}", { headers: jsonHeaders });
    }
    if (url.pathname.startsWith("/reel/")) {
      const id = url.pathname.slice("/reel/".length).replace(/\.jpg$/, "");
      if (!/^[A-Za-z0-9_-]+$/.test(id)) return new Response("not found", { status: 404 });
      const bytes = await env.FEEDS.get("reel:" + id, "arrayBuffer");
      if (!bytes) return new Response("not found", { status: 404 });
      return new Response(bytes, {
        headers: {
          "content-type": "image/jpeg",
          "cache-control": "public, max-age=86400",
          "access-control-allow-origin": "*",
        },
      });
    }
    if (url.pathname === "/refresh" && request.method === "POST") {
      const token = request.headers.get("x-refresh-token") || "";
      if (!env.REFRESH_TOKEN || token !== env.REFRESH_TOKEN) {
        return new Response("unauthorized", { status: 401 });
      }
      const result = await refresh(env);
      return json(result);
    }
    return new Response("not found", { status: 404 });
  },
};
