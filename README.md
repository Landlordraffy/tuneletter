# TuneLetter

Live at **https://tuneletter.netlify.app/**

A tiny "send a song" website: pick a track, write a note, and send the whole
thing as a link. Inspired by the idea behind sites like sendthesong.xyz, but
written and designed from scratch here. No copied text, code, or assets.

## What it does

- **Write** a letter: pick a song, add a note, a mood, up to four stickers, and
  your message.
- **Songs come ready to play**: the built-in shelf has 72 songs across six
  moods, each already paired with a YouTube player, so you never have to hunt
  for a link. Search the shelf in the composer and click a song; the player is
  attached automatically. "Surprise me" picks one at random, link included.
- **Live preview** of the letter card while you type.
- **Spotify, if you want it**: log in with Spotify (your own free Client ID, PKCE,
  no server secret) and every shelf song gets a ♫ button that swaps in the real
  Spotify track, your top/liked tracks appear in the composer, and the
  **Spotify** page lets you search the whole catalog, open your playlists and
  drop any song into a letter.
- **Share by link**: finishing a letter saves it in the cloud (Netlify Blobs)
  and gives you a short link like
  `tuneletter.netlify.app/letter/abc123xyz` (old `#/letter?id=…` links still
  work). It opens on any device for **30
  days**, then it is deleted automatically (both on read and by a daily
  cleanup function). If the cloud cannot be reached, the letter is base64url
  encoded into the link itself instead, so nothing gets lost.
- **Your own version**: a collapsible "type a different song / paste your own
  link" section still accepts any title, artist, and YouTube or Spotify link
  (lazy players load only after pressing play; the composer has a "Find it on
  Spotify" shortcut).
- **Your letters**: a local history saved in `localStorage`, with delete and
  clear options.
- **Browse**: the full song shelf grouped by mood, with inline previews and a
  one-click "Use this song" button that pre-fills the composer.
- **World browser**: every saved letter appears on a public wall for its 30
  days, and you can search it by the name a letter was written for. Press play
  on a card to hear the song right there. Tick "Keep it out of the World
  browser" in the composer to hide one (the link still works).

## Run it

The site is static files in `public/` plus one Netlify Function in
`netlify/functions/`. On Netlify everything works out of the box
(`netlify deploy --prod`). To preview the static site locally:

```sh
npx serve tuneletter/public
# or
python -m http.server 8000 --directory tuneletter/public
```

To test the cloud letters locally, use `netlify dev` from `tuneletter/`
(needs `npm install` first). Opening `public/index.html` straight from disk
still works; letters just fall back to link-embedded mode.

## Cloud letters (30 days)

- `POST /api/letters` (JSON letter) stores it in the `tuneletter-letters` Blobs
  store with `expiresAt = now + 30 days` and returns `{ id, expiresAt, letter }`.
- `GET /api/letters?id=…` returns the letter, `404` if unknown, `410` if it
  has expired (expired letters are deleted on sight).
- `GET /api/letters?list=1&q=name` returns up to 60 recent letters for the
  World browser page (`#/world`), newest first, filtered by the recipient's
  name, with the song link so each card can play. Letters sent with
  `hidden: true` are left out; everything else in a letter (message, song,
  mood, stickers) is public there.
- `netlify/functions/cleanup.mjs` runs daily at 03:00 UTC and deletes any
  letter past its expiry date.
- Letters live at `/letter/<12-char id>` (a `_redirects` rule serves the app for
  any `/letter/*` path); old `#/letter?id=…` and `#/letter?d=<base64>` links
  keep working.

## Spotify login (optional)

The composer can show your own Spotify music and let you preview it before
sending a letter. It uses Spotify's Authorization Code + PKCE flow, so there is
no server and no client secret. TuneLetter ships with its own Spotify app's
Client ID (`3b267d261a3248d0b42e757cafd821de` in `public/app.js`, public by
design), so visitors just press "Log in with Spotify".

- To use a different Spotify app, press "Use my own Spotify app" in the
  composer and paste its Client ID. It stays in your browser. The in-app
  tutorial at `#/tutorial` (also linked from the composer) walks through
  creating the app step by step.
- The registered Redirect URI is `https://tuneletter.netlify.app/`. Login only
  works from that address until you add your own (Spotify refuses insecure
  redirect URIs, so `http://localhost` may be rejected).
- Spotify apps on the Personal tier only let the app owner (who needs
  Premium) and up to five users added in the dashboard's User Management log
  in. Business access, which opens the app to all Spotify users, needs an
  approved application at developer.spotify.com.

## Files

| File | Purpose |
| --- | --- |
| `public/index.html` | Shell, header, footer |
| `public/styles.css` | All the paper-and-vinyl styling |
| `public/app.js` | Data, letter encoding, views, hash router |
| `netlify/functions/letters.mjs` | Save / fetch cloud letters (`/api/letters`) |
| `netlify/functions/cleanup.mjs` | Daily sweep that deletes expired letters |
| `netlify.toml` | Publish dir, functions dir, security headers |

## Notes

- No build step, no tracking. The only backend is the small Blobs-backed
  function that holds letters for 30 days.
- Anyone with a letter's link can read it, and cloud letters stay live for 30
  days. Don't put secrets in a letter.
- Song titles and artists are credited to their creators; no lyrics or audio are
  included. The YouTube player is loaded from `youtube-nocookie.com` and the
  Spotify player from `open.spotify.com/embed`, only when the recipient presses
  play. Spotify login tokens live in your browser's `localStorage` and are only
  sent to Spotify's own API.

Made for the hopelessly sentimental. 💌
