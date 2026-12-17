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
  play. There is no Spotify login: a static site has no server to keep an app
  secret, so links and embeds are the connection.

Made for the hopelessly sentimental. 💌
