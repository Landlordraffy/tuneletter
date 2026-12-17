# TuneLetter

Live at **https://landlordraffy.github.io/tuneletter/**

A tiny "send a song" website: pick a track, write a note, and send the whole
thing as a link. Inspired by the idea behind sites like sendthesong.xyz, but
written and designed from scratch here. No copied text, code, or assets.

## What it does

- **Write** a letter: recipient, sender, song title, artist, optional song link,
  a mood, up to four stickers, and your message.
- **Live preview** of the letter card while you type.
- **Share by link**: the whole letter is base64url-encoded into the URL, so it
  opens anywhere with no server or account.
- **YouTube and Spotify links** get a lazy player (loads only after pressing
  play). Spotify links can be pasted from the app's share menu, and the
  composer has a "Find it on Spotify" shortcut.
- **Your letters**: a local history saved in `localStorage`, with delete and
  clear options.
- **Browse**: a small shelf of song ideas grouped by mood.

## Run it

Just open `index.html` in a browser. Or serve the folder:

```sh
npx serve tuneletter
# or
python -m http.server 8000 --directory tuneletter
```

## Spotify login (optional)

The composer can show your own Spotify music and let you preview it before
sending a letter. It uses Spotify's Authorization Code + PKCE flow, so there is
no server and no client secret.

1. Create a free app at https://developer.spotify.com/dashboard.
2. In the app settings, add this Redirect URI exactly:
   `https://landlordraffy.github.io/tuneletter/` (and `http://localhost:8000/`
   if you serve it locally).
3. Copy the app's Client ID and paste it into the "From your Spotify" box in
   the composer. It stays in your browser.
4. Press "Log in with Spotify". Browse your top tracks and saved songs, hear
   them in the player, and fill the letter with one click.

Spotify apps in development mode only let the app owner (and users you add in
the dashboard) log in.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Shell, header, footer |
| `styles.css` | All the paper-and-vinyl styling |
| `app.js` | Data, letter encoding, views, hash router |

## Notes

- No build step, no dependencies, no tracking.
- Letters are encoded, not encrypted. Don't put secrets in a link.
- Song titles and artists are credited to their creators; no lyrics or audio are
  included. The YouTube player is loaded from `youtube-nocookie.com` and the
  Spotify player from `open.spotify.com/embed`, only when the recipient presses
  play. Spotify login tokens live in your browser's `localStorage` and are only
  sent to Spotify's own API.

Made for the hopelessly sentimental. 💌
