import { getStore } from "@netlify/blobs";

/*
 * TuneLetter letters API
 *   POST /api/letters      -> save a letter for 30 days, returns { id, expiresAt, letter }
 *   GET  /api/letters?id=  -> fetch a saved letter, or 404 / 410 once it has faded
 *   GET  /api/letters?list=1&q=name -> recent letters for the world browser
 *
 * Letters live in Netlify Blobs. Nothing here needs an account, and every
 * letter carries its own expiry date so the daily cleanup (and every read)
 * can drop it after 30 days.
 */

const STORE_NAME = "tuneletter-letters";
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
const MAX_BODY_BYTES = 16 * 1024;
const LIST_LIMIT = 60; // letters returned per world-browser page
const LIST_SCAN = 800; // blobs inspected per request, newest-ish first
const ID_ALPHABET = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MOOD_IDS = new Set(["love", "miss", "thanks", "sorry", "yay", "random"]);
const STICKERS = new Set(["❤️", "🌷", "✨", "🌙", "☕", "🐚", "🎧", "🕊️"]);

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function newId(length = 12) {
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  let id = "";
  for (let i = 0; i < length; i++) id += ID_ALPHABET[bytes[i] % ID_ALPHABET.length];
  return id;
}

const text = (value, max) =>
  typeof value === "string" ? value.replace(/\u0000/g, "").trim().slice(0, max) : "";

function cleanLetter(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;

  const letter = {
    to: text(input.to, 60),
    from: text(input.from, 60),
    title: text(input.title, 120),
    artist: text(input.artist, 120),
    link: text(input.link, 400),
    mood: MOOD_IDS.has(input.mood) ? input.mood : "random",
    message: text(input.message, 600),
    stickers: Array.isArray(input.stickers)
      ? [...new Set(input.stickers.filter((s) => STICKERS.has(s)))].slice(0, 4)
      : [],
    hidden: input.hidden === true
  };

  if (!letter.title || !letter.message) return null;

  if (letter.link) {
    try {
      const url = new URL(letter.link);
      if (!["http:", "https:", "spotify:"].includes(url.protocol)) return null;
    } catch (_) {
      return null;
    }
  }

  return letter;
}

async function readJsonBody(request) {
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_BODY_BYTES) return { tooLarge: true };

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return { tooLarge: true };

  try {
    return { value: JSON.parse(raw) };
  } catch (_) {
    return { invalid: true };
  }
}

export default async (request) => {
  const store = getStore(STORE_NAME);

  try {
    if (request.method === "POST") {
      const body = await readJsonBody(request);
      if (body.tooLarge) return json({ error: "too_large" }, 413);
      if (body.invalid) return json({ error: "invalid_json" }, 400);

      const letter = cleanLetter(body.value);
      if (!letter) return json({ error: "invalid_letter" }, 400);

      let id = newId();
      for (let attempt = 0; attempt < 3; attempt++) {
        const taken = await store.getMetadata(id);
        if (!taken) break;
        id = newId();
      }

      const now = Date.now();
      const record = { ...letter, createdAt: now, expiresAt: now + TTL_MS };

      await store.setJSON(id, record, { metadata: { expiresAt: record.expiresAt } });

      return json({ id, createdAt: record.createdAt, expiresAt: record.expiresAt, letter: { ...record, id } }, 201);
    }

    if (request.method === "GET") {
      const url = new URL(request.url);

      if (url.searchParams.get("list")) {
        // World browser: newest letters first, optionally filtered by recipient.
        const query = (url.searchParams.get("q") || "").trim().toLowerCase().slice(0, 60);
        const keys = [];
        for await (const page of store.list({ paginate: true })) {
          for (const blob of page.blobs) keys.push(blob.key);
          if (keys.length >= LIST_SCAN) break;
        }

        const now = Date.now();
        const records = [];
        for (let i = 0; i < keys.length; i += 40) {
          const chunk = await Promise.all(
            keys.slice(i, i + 40).map(async (key) => {
              try {
                return { key, record: await store.get(key, { type: "json" }) };
              } catch (_) {
                return { key, record: null };
              }
            })
          );
          records.push(...chunk);
        }

        const letters = records
          .filter(({ key, record }) =>
            record &&
            !record.hidden &&
            record.expiresAt > now &&
            (!query || String(record.to || "").toLowerCase().includes(query))
          )
          .sort((a, b) => (b.record.createdAt || 0) - (a.record.createdAt || 0))
          .slice(0, LIST_LIMIT)
          .map(({ key, record }) => ({
            id: key,
            to: record.to,
            from: record.from,
            title: record.title,
            artist: record.artist,
            mood: record.mood,
            message: record.message,
            stickers: record.stickers,
            link: record.link,
            createdAt: record.createdAt,
            expiresAt: record.expiresAt
          }));

        return json({ letters, total: letters.length });
      }

      const id = url.searchParams.get("id") || "";

      if (!/^[A-Za-z0-9]{6,32}$/.test(id)) return json({ error: "not_found" }, 404);

      const record = await store.get(id, { type: "json" });

      if (!record) return json({ error: "not_found" }, 404);

      if (!record.expiresAt || record.expiresAt <= Date.now()) {
        await store.delete(id);
        return json({ error: "expired" }, 410);
      }

      return json({ id, letter: { ...record, id } });
    }

    return json({ error: "method_not_allowed" }, 405);
  } catch (error) {
    console.error("letters function error", error);
    return json({ error: "server_error" }, 500);
  }
};

export const config = {
  path: "/api/letters"
};
