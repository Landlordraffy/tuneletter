'use strict';

/* ============================================================
   TuneLetter
   A song-letter maker that runs entirely in the browser.
   Letters travel inside the link (base64url), history in localStorage.
   ============================================================ */

/* ----------------------------- data ----------------------------- */

const MOODS = [
  { id: 'love',   label: 'in love',      emoji: '💗', color: 'var(--rose)' },
  { id: 'miss',   label: 'missing you',  emoji: '🌙', color: 'var(--lavender)' },
  { id: 'thanks', label: 'thankful',     emoji: '🌷', color: 'var(--sage)' },
  { id: 'sorry',  label: 'sorry',        emoji: '🕊️', color: 'var(--coral)' },
  { id: 'yay',    label: 'celebrating',  emoji: '✨', color: 'var(--gold)' },
  { id: 'random', label: 'just because', emoji: '🎧', color: 'var(--ink)' }
];

const STICKERS = ['❤️', '🌷', '✨', '🌙', '☕', '🐚', '🎧', '🕊️'];

const SONGS = [
  { title: "Space Song", artist: "Beach House", mood: 'love', yt: 'RBtlPT23PTM' },
  { title: "Ivy", artist: "Frank Ocean", mood: 'love', yt: 'AE005nZeF-A' },
  { title: "Lovers' Carvings", artist: "Bibio", mood: 'love', yt: '2F-02yhAAMw' },
  { title: "Electric Love", artist: "BØRNS", mood: 'love', yt: 'RYr96YYEaZY' },
  { title: "Cherry Wine", artist: "Hozier", mood: 'love', yt: 'SdSCCwtNEjA' },
  { title: "The Dress Looks Nice on You", artist: "Sufjan Stevens", mood: 'love', yt: '4l7fcLyVfJ0' },
  { title: "Can't Help Falling in Love", artist: "Elvis Presley", mood: 'love', yt: 'vGJTaP6anOU' },
  { title: "Lover", artist: "Taylor Swift", mood: 'love', yt: '-BjZmE2gtdo' },
  { title: "At Last", artist: "Etta James", mood: 'love', yt: 'cZag0E32is0' },
  { title: "Adore You", artist: "Harry Styles", mood: 'love', yt: 'VF-r5TtlT9w' },
  { title: "Kiss Me", artist: "Sixpence None the Richer", mood: 'love', yt: 'zlEMp315cNQ' },
  { title: "Best Part", artist: "Daniel Caesar & H.E.R.", mood: 'love', yt: 'hKgl5-lkT8U' },
  { title: "Wish You Were Here", artist: "Pink Floyd", mood: 'miss', yt: 'K6qj09OHvjw' },
  { title: "Where'd All the Time Go?", artist: "Dr. Dog", mood: 'miss', yt: 'yndr9x5BxJk' },
  { title: "I Will Follow You Into the Dark", artist: "Death Cab for Cutie", mood: 'miss', yt: '3iV_1ESMHaI' },
  { title: "Re: Stacks", artist: "Bon Iver", mood: 'miss', yt: '3w68krri0bw' },
  { title: "Moon River", artist: "Andy Williams", mood: 'miss', yt: '3tuJ34YgW0c' },
  { title: "I Miss You", artist: "Blink-182", mood: 'miss', yt: 's1tAYmMjLdY' },
  { title: "See You Again", artist: "Wiz Khalifa ft. Charlie Puth", mood: 'miss', yt: 'RgKAFK5djSk' },
  { title: "Skinny Love", artist: "Bon Iver", mood: 'miss', yt: '95FyXUHv8hk' },
  { title: "Talking to the Moon", artist: "Bruno Mars", mood: 'miss', yt: 'fXw0jcYbqdo' },
  { title: "All I Want", artist: "Kodaline", mood: 'miss', yt: 'mtf7hC17IBM' },
  { title: "Linger", artist: "The Cranberries", mood: 'miss', yt: 'G6Kspj3OO0s' },
  { title: "Stay", artist: "Rihanna ft. Mikky Ekko", mood: 'miss', yt: 'JF8BRvqGCNs' },
  { title: "Graceland", artist: "Paul Simon", mood: 'thanks', yt: 'GP6a-7MP91g' },
  { title: "Golden", artist: "Harry Styles", mood: 'thanks', yt: 'P3cffdsEXXw' },
  { title: "Kind & Generous", artist: "Natalie Merchant", mood: 'thanks', yt: 'uAwyIad93-c' },
  { title: "Thank You", artist: "Led Zeppelin", mood: 'thanks', yt: '12KbOAc8vmk' },
  { title: "Count on Me", artist: "Bruno Mars", mood: 'thanks', yt: '6k8cpUkKK4c' },
  { title: "Thank You for the Music", artist: "ABBA", mood: 'thanks', yt: '0dcbw4IEY5w' },
  { title: "What a Wonderful World", artist: "Louis Armstrong", mood: 'thanks', yt: 'rBrd_3VMC3c' },
  { title: "Lean on Me", artist: "Bill Withers", mood: 'thanks', yt: 'fOZ-MySzAac' },
  { title: "You've Got a Friend", artist: "Carole King", mood: 'thanks', yt: 'eAR_Ff5A8Rk' },
  { title: "Thank You", artist: "Dido", mood: 'thanks', yt: '1TO48Cnl66w' },
  { title: "You Are the Best Thing", artist: "Ray LaMontagne", mood: 'thanks', yt: 'pkntWssHboY' },
  { title: "Fix You", artist: "Coldplay", mood: 'thanks', yt: 'k4V3Mo61fJM' },
  { title: "The Night We Met", artist: "Lord Huron", mood: 'sorry', yt: 'KtlgYxa6BMU' },
  { title: "Back to the Old House", artist: "The Smiths", mood: 'sorry', yt: 'FEjnygpOgwc' },
  { title: "Crying", artist: "Roy Orbison", mood: 'sorry', yt: 'k_L_GZLa5ow' },
  { title: "Apologize", artist: "OneRepublic", mood: 'sorry', yt: '-rKUT6zugJ0' },
  { title: "Sorry Seems to Be the Hardest Word", artist: "Elton John", mood: 'sorry', yt: 'c3nScN89Klo' },
  { title: "Sorry", artist: "Justin Bieber", mood: 'sorry', yt: 'fRh_vgS2dFE' },
  { title: "Hard to Say I'm Sorry", artist: "Chicago", mood: 'sorry', yt: '1A0MPWseJIE' },
  { title: "Nothing Compares 2 U", artist: "Sinéad O'Connor", mood: 'sorry', yt: '0-EF60neguk' },
  { title: "Say Something", artist: "A Great Big World & Christina Aguilera", mood: 'sorry', yt: '-2U0Ivkn2Ds' },
  { title: "Before You Go", artist: "Lewis Capaldi", mood: 'sorry', yt: 'Jtauh8GcxBY' },
  { title: "Hurt", artist: "Johnny Cash", mood: 'sorry', yt: '8AHCfZTRGiI' },
  { title: "Against All Odds", artist: "Phil Collins", mood: 'sorry', yt: 'wuvtoyVi7vY' },
  { title: "September", artist: "Earth, Wind & Fire", mood: 'yay', yt: 'Gs069dndIYk' },
  { title: "Dancing Queen", artist: "ABBA", mood: 'yay', yt: 'xFrGuyw1V8s' },
  { title: "Don't Stop Me Now", artist: "Queen", mood: 'yay', yt: 'MHi9mKq0slA' },
  { title: "Valerie", artist: "Mark Ronson ft. Amy Winehouse", mood: 'yay', yt: 'bixuI_GV5I0' },
  { title: "Walking on a Dream", artist: "Empire of the Sun", mood: 'yay', yt: 'eimgRedLkkU' },
  { title: "Good as Hell", artist: "Lizzo", mood: 'yay', yt: 'vuq-VAiW9kw' },
  { title: "Can't Stop the Feeling!", artist: "Justin Timberlake", mood: 'yay', yt: 'ru0K8uYEZWw' },
  { title: "Levitating", artist: "Dua Lipa", mood: 'yay', yt: 'TUVcZfQe-Kw' },
  { title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", mood: 'yay', yt: 'OPf0YbXqDm0' },
  { title: "I Wanna Dance with Somebody", artist: "Whitney Houston", mood: 'yay', yt: 'eH3giaIzONA' },
  { title: "Walking on Sunshine", artist: "Katrina and the Waves", mood: 'yay', yt: 'iPUmE-tne5U' },
  { title: "Dog Days Are Over", artist: "Florence + the Machine", mood: 'yay', yt: 'iWOyfLBYtuU' },
  { title: "Dreams", artist: "Fleetwood Mac", mood: 'random', yt: 'Y3ywicffOj4' },
  { title: "Here Comes the Sun", artist: "The Beatles", mood: 'random', yt: 'KQetemT1sWc' },
  { title: "Banana Pancakes", artist: "Jack Johnson", mood: 'random', yt: 'YdgoG8hTMUw' },
  { title: "Coffee", artist: "beabadoobee", mood: 'random', yt: 'C6CeA6vRtW4' },
  { title: "Put Your Records On", artist: "Corinne Bailey Rae", mood: 'random', yt: 'rjOhZZyn30k' },
  { title: "Lovely Day", artist: "Bill Withers", mood: 'random', yt: 'bEeaS6fuUoA' },
  { title: "Riptide", artist: "Vance Joy", mood: 'random', yt: 'TL_oroU9eN8' },
  { title: "Budapest", artist: "George Ezra", mood: 'random', yt: 'VHrLPs3_1Fs' },
  { title: "Mystery of Love", artist: "Sufjan Stevens", mood: 'random', yt: '4WTt69YO2VI' },
  { title: "Sweet Disposition", artist: "The Temper Trap", mood: 'random', yt: 'jxKjOOR9sPU' },
  { title: "Sunday Best", artist: "Surfaces", mood: 'random', yt: '_83KqwEEGw4' },
  { title: "Pink + White", artist: "Frank Ocean", mood: 'random', yt: 'uzS3WG6__G4' }
];

const SAMPLE_LETTERS = [
  {
    to: 'Maya',
    from: 'Nico',
    mood: 'love',
    title: "Lovers' Carvings",
    artist: 'Bibio',
    message: 'I heard this on the way home and thought of the way you hum when you cook. That is all. That is the whole letter.',
    stickers: ['❤️', '🌷']
  },
  {
    to: 'Dad',
    from: 'Sam',
    mood: 'thanks',
    title: 'Graceland',
    artist: 'Paul Simon',
    message: 'For every Sunday drive where you let me pick the music. I finally get why you never skipped this one.',
    stickers: ['✨', '☕']
  },
  {
    to: 'Jules',
    from: 'Ari',
    mood: 'miss',
    title: 'Space Song',
    artist: 'Beach House',
    message: 'It is 1 a.m., the city is loud, and this song is the exact shape of missing you. Come back soon?',
    stickers: ['🌙', '🐚']
  }
];

/* --------------------------- constants -------------------------- */

const DRAFT_KEY = 'tuneletter.draft';
const HISTORY_KEY = 'tuneletter.history';
const MAX_STICKERS = 4;

/* ---------------------------- helpers --------------------------- */

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

const esc = (value = '') =>
  String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));

const moodById = (id) => MOODS.find((m) => m.id === id) || MOODS[0];

const songLink = (song) => (song && song.yt ? `https://www.youtube.com/watch?v=${song.yt}` : '');

function findSong(title, artist) {
  const t = String(title || '').trim().toLowerCase();
  if (!t) return null;
  const a = String(artist || '').trim().toLowerCase();
  const exactArtist = a
    ? SONGS.find((s) => s.title.toLowerCase() === t && s.artist.toLowerCase() === a)
    : null;
  return exactArtist
    || SONGS.find((s) => s.title.toLowerCase() === t && a && s.artist.toLowerCase().includes(a))
    || SONGS.find((s) => s.title.toLowerCase() === t)
    || null;
}

function youtubeId(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') return u.pathname.slice(1).split('/')[0] || null;
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
      const v = u.searchParams.get('v');
      if (v) return v;
      const match = u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{6,})/);
      if (match) return match[1];
    }
  } catch (_) {
    /* not a url, that's fine */
  }
  return null;
}

function spotifyEmbed(url) {
  if (!url) return null;
  const kinds = ['track', 'album', 'playlist', 'episode', 'show'];
  try {
    if (url.startsWith('spotify:')) {
      const parts = url.split(':');
      if (kinds.includes(parts[1]) && parts[2]) return { kind: parts[1], id: parts[2] };
      return null;
    }
    const u = new URL(url);
    if (u.hostname.replace(/^www\./, '') !== 'open.spotify.com') return null;
    const parts = u.pathname.split('/').filter(Boolean);
    const i = parts.findIndex((part) => kinds.includes(part));
    if (i >= 0 && parts[i + 1]) return { kind: parts[i], id: parts[i + 1] };
  } catch (_) {
    /* not a url, that's fine */
  }
  return null;
}

function encodeLetter(data) {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function decodeLetter(str) {
  try {
    let base = str.replace(/-/g, '+').replace(/_/g, '/');
    while (base.length % 4) base += '=';
    const binary = atob(base);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const data = JSON.parse(new TextDecoder().decode(bytes));
    return data && typeof data === 'object' ? data : null;
  } catch (_) {
    return null;
  }
}

function newId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

/* -------------------------- storage ----------------------------- */

function loadDraft() {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY)) || {};
  } catch (_) {
    return {};
  }
}

function saveDraft(draft) {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch (_) {
    /* storage can be blocked; the page still works */
  }
}

function clearDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
  } catch (_) {
    /* ignore */
  }
}

function loadHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem(HISTORY_KEY));
    return Array.isArray(raw) ? raw.filter((item) => item && item.title) : [];
  } catch (_) {
    return [];
  }
}

function saveHistory(list) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 50)));
  } catch (_) {
    /* ignore */
  }
}

function addToHistory(letter) {
  const list = loadHistory().filter((item) => item.id !== letter.id);
  list.unshift(letter);
  saveHistory(list);
}

function deleteFromHistory(id) {
  saveHistory(loadHistory().filter((item) => item.id !== id));
}

/* -------------------------- cloud letters ------------------------ */

const CLOUD_API = '/api/letters';
const CLOUD_DAYS = 30;

async function cloudSave(letter) {
  const res = await fetch(CLOUD_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(letter)
  });
  if (!res.ok) throw new Error(`cloud save failed (${res.status})`);
  const data = await res.json();
  if (!data || !data.id) throw new Error('cloud save returned nothing');
  return data;
}

async function cloudLoad(id) {
  let res;
  try {
    res = await fetch(`${CLOUD_API}?id=${encodeURIComponent(id)}`);
  } catch (_) {
    return { error: true };
  }
  if (res.status === 404 || res.status === 410) return { missing: true };
  if (!res.ok) return { error: true };
  try {
    const data = await res.json();
    return data && data.letter ? data : { error: true };
  } catch (_) {
    return { error: true };
  }
}

/* ------------------------- spotify login ------------------------ */

const SPOTIFY_API = 'https://api.spotify.com/v1';
const SPOTIFY_AUTH = 'https://accounts.spotify.com/authorize';
const SPOTIFY_TOKEN = 'https://accounts.spotify.com/api/token';
const SPOTIFY_SCOPES = 'user-read-private user-read-email user-library-read user-top-read playlist-read-private';
const SPOTIFY_CLIENT_KEY = 'tuneletter.spotify.clientId';
// TuneLetter's own Spotify app Client ID (public by design: PKCE needs no secret).
const SPOTIFY_DEFAULT_CLIENT_ID = '3b267d261a3248d0b42e757cafd821de';
const SPOTIFY_TOKENS_KEY = 'tuneletter.spotify.tokens';
const SPOTIFY_VERIFIER_KEY = 'tuneletter.spotify.verifier';
const SPOTIFY_STATE_KEY = 'tuneletter.spotify.state';
const SPOTIFY_RETURN_KEY = 'tuneletter.spotify.return';

// One canonical redirect URI for the whole site, no matter which page you are on.
const spotifyRedirectUri = () => (location.protocol === 'file:' ? '' : location.origin + '/');

function readStore(key) {
  try {
    return localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

function writeStore(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch (_) {
    /* ignore */
  }
}

const spotifyClientId = () => readStore(SPOTIFY_CLIENT_KEY) || SPOTIFY_DEFAULT_CLIENT_ID;
const setSpotifyClientId = (id) => writeStore(SPOTIFY_CLIENT_KEY, id || null);
const looksLikeClientId = (id) => /^[0-9a-f]{32}$/i.test(id || '');

function loadSpotifyTokens() {
  try {
    return JSON.parse(readStore(SPOTIFY_TOKENS_KEY) || 'null');
  } catch (_) {
    return null;
  }
}

function saveSpotifyTokens(tokens) {
  writeStore(SPOTIFY_TOKENS_KEY, tokens ? JSON.stringify(tokens) : null);
}

const clearSpotifyTokens = () => saveSpotifyTokens(null);

function randomString(length) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (b) => chars[b % chars.length]).join('');
}

function toBase64url(buffer) {
  let text = '';
  new Uint8Array(buffer).forEach((b) => { text += String.fromCharCode(b); });
  return btoa(text).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function spotifyChallenge(verifier) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  return toBase64url(digest);
}

function canSpotifyLogin() {
  return Boolean(spotifyClientId() && window.crypto && crypto.subtle && location.protocol !== 'file:');
}

async function spotifyLogin() {
  if (!spotifyClientId()) {
    toast('Add your Spotify Client ID first.');
    return;
  }
  if (!looksLikeClientId(spotifyClientId())) {
    toast('That saved ID is not a Client ID. Open your app at developer.spotify.com and copy its Client ID (32 letters and numbers).');
    return;
  }
  if (!canSpotifyLogin()) {
    toast('Spotify login needs https (or localhost) and a Client ID.');
    return;
  }
  if (/\.netlify\.app$/i.test(location.hostname) && location.hostname !== 'tuneletter.netlify.app') {
    toast('Spotify only knows the main address. Open tuneletter.netlify.app and log in from there.');
    return;
  }
  const verifier = randomString(96);
  const state = randomString(16);
  sessionStorage.setItem(SPOTIFY_VERIFIER_KEY, verifier);
  sessionStorage.setItem(SPOTIFY_STATE_KEY, state);
  sessionStorage.setItem(SPOTIFY_RETURN_KEY, location.hash || '#/compose');

  const url = new URL(SPOTIFY_AUTH);
  url.searchParams.set('client_id', spotifyClientId());
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('redirect_uri', spotifyRedirectUri());
  url.searchParams.set('scope', SPOTIFY_SCOPES);
  url.searchParams.set('code_challenge_method', 'S256');
  url.searchParams.set('code_challenge', await spotifyChallenge(verifier));
  url.searchParams.set('state', state);
  location.href = url.toString();
}

async function spotifyTokenRequest(body) {
  const res = await fetch(SPOTIFY_TOKEN, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(body)
  });
  if (!res.ok) throw new Error(`Spotify token error ${res.status}`);
  const data = await res.json();
  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token || (loadSpotifyTokens() || {}).refresh_token || '',
    expires_at: Date.now() + (data.expires_in || 3600) * 1000 - 60000
  };
}

function spotifyExchangeCode(code) {
  return spotifyTokenRequest({
    client_id: spotifyClientId(),
    grant_type: 'authorization_code',
    code,
    redirect_uri: spotifyRedirectUri(),
    code_verifier: sessionStorage.getItem(SPOTIFY_VERIFIER_KEY) || ''
  });
}

async function spotifyRefresh() {
  const tokens = loadSpotifyTokens();
  if (!tokens || !tokens.refresh_token) return null;
  try {
    const fresh = await spotifyTokenRequest({
      client_id: spotifyClientId(),
      grant_type: 'refresh_token',
      refresh_token: tokens.refresh_token
    });
    saveSpotifyTokens(fresh);
    return fresh;
  } catch (_) {
    clearSpotifyTokens();
    return null;
  }
}

async function spotifyApi(path, retry = true) {
  let tokens = loadSpotifyTokens();
  if (!tokens) throw new Error('Not logged in');
  if (Date.now() > (tokens.expires_at || 0)) {
    tokens = await spotifyRefresh();
    if (!tokens) throw new Error('Spotify session expired');
  }
  const res = await fetch(SPOTIFY_API + path, {
    headers: { Authorization: `Bearer ${tokens.access_token}` }
  });
  if (res.status === 401 && retry && (await spotifyRefresh())) {
    return spotifyApi(path, false);
  }
  if (!res.ok) {
    const error = new Error(`Spotify API error ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

const spotifyArtists = (track) => (track.artists || []).map((a) => a.name).join(', ');

async function spotifySearchTrack(title, artist) {
  const query = [title, artist].filter(Boolean).join(' ');
  const data = await spotifyApi(`/search?type=track&limit=1&q=${encodeURIComponent(query)}`);
  return (data.tracks && data.tracks.items && data.tracks.items[0]) || null;
}

const SPOTIFY_PROXY = '/api/spotify';

async function spotifyCatalog(path) {
  const res = await fetch(`${SPOTIFY_PROXY}${path}`);
  if (!res.ok) {
    const error = new Error(`Spotify API error ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

async function spotifySearchAny(title, artist) {
  if (loadSpotifyTokens()) return spotifySearchTrack(title, artist);
  const query = [title, artist].filter(Boolean).join(' ');
  const data = await spotifyCatalog(`?q=${encodeURIComponent(query)}`);
  return (data.tracks || [])[0] || null;
}

function spotifyPlayerHTML(trackId) {
  return `<div class="player player--spotify" style="--player-h:152px"><iframe src="https://open.spotify.com/embed/track/${encodeURIComponent(trackId)}?utm_source=generator" title="Spotify player" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></div>`;
}

async function handleSpotifyRedirect() {
  const params = new URLSearchParams(location.search);
  const code = params.get('code');
  const denied = params.get('error');
  if (!code && !denied) return;

  const state = params.get('state');
  const returnHash = sessionStorage.getItem(SPOTIFY_RETURN_KEY) || '#/compose';
  history.replaceState(null, '', location.pathname + location.hash);

  if (denied) {
    toast('Spotify login was cancelled.');
    return;
  }
  if (state !== sessionStorage.getItem(SPOTIFY_STATE_KEY)) {
    toast('Spotify login could not be verified. Try again.');
    return;
  }

  try {
    saveSpotifyTokens(await spotifyExchangeCode(code));
    toast('Spotify connected');
    location.hash = returnHash;
  } catch (_) {
    toast('Spotify login failed. Check the app settings.');
  } finally {
    sessionStorage.removeItem(SPOTIFY_VERIFIER_KEY);
    sessionStorage.removeItem(SPOTIFY_STATE_KEY);
    sessionStorage.removeItem(SPOTIFY_RETURN_KEY);
  }
}

/* -------------------------- ui helpers -------------------------- */

let toastTimer = 0;

function toast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2300);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (_) {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }
}

/* ------------------------- letter card -------------------------- */

function letterCardHTML(d = {}, opts = {}) {
  const mood = moodById(d.mood);
  const yt = youtubeId(d.link);
  const sp = spotifyEmbed(d.link);
  const plain = Boolean(opts.preview);

  const stickers = (d.stickers || [])
    .map((s, i) => `<span class="sticker" style="--i:${i}">${s}</span>`)
    .join('');

  const searchable = Boolean(d.title) && !yt && !sp && !plain;

  const play = yt && !plain
    ? `<button class="track__play" type="button" data-yt="${esc(yt)}" aria-label="Play ${esc(d.title || 'the song')}">▶</button>`
    : sp && !plain
      ? `<button class="track__play track__play--spotify" type="button" data-spotify="${esc(sp.kind)}:${esc(sp.id)}" aria-label="Play ${esc(d.title || 'the song')} on Spotify">♫</button>`
      : searchable
        ? `<button class="track__play track__play--spotify" type="button" data-sp-search data-title="${esc(d.title)}" data-artist="${esc(d.artist || '')}" aria-label="Find and play ${esc(d.title)}">♫</button>`
        : '';

  const link = d.link && !yt && !plain
    ? `<a class="track__link" href="${esc(d.link)}" target="_blank" rel="noopener noreferrer">open ↗</a>`
    : '';

  const slot = (yt || sp || searchable) && !plain ? '<div class="player-slot" hidden></div>' : '';

  return `
    <article class="letter-card" style="--mood:${mood.color}">
      <header class="letter-card__head">
        <div class="letter-card__who">
          <span class="letter-card__label">a song for</span>
          <span class="letter-card__to">${esc(d.to || 'you')}</span>
        </div>
        <span class="letter-card__mood">${mood.emoji} ${mood.label}</span>
      </header>
      <p class="letter-card__message">${esc(d.message || '…')}</p>
      <div class="track">
        <span class="vinyl vinyl--sm" aria-hidden="true"></span>
        <span class="track__meta">
          <span class="track__title">${esc(d.title || 'Untitled song')}</span>
          ${d.artist ? `<span class="track__artist">${esc(d.artist)}</span>` : ''}
        </span>
        ${play}${link}
      </div>
      ${slot}
      <footer class="letter-card__foot">
        <span class="letter-card__from">from ${esc(d.from || 'a friend')}</span>
        <span class="letter-card__stickers" aria-hidden="true">${stickers}</span>
      </footer>
    </article>`;
}

async function playTrack(button) {
  const card = button.closest('.letter-card, .world-card');
  const slot = card && card.querySelector('.player-slot');
  const track = button.closest('.track');
  if (!slot || !track) return;

  if (button.dataset.spSearch !== undefined) {
    const title = button.dataset.title || '';
    const artist = button.dataset.artist || '';
    track.hidden = true;
    slot.hidden = false;
    slot.innerHTML = '<p class="label-note">Looking for the song on Spotify&hellip;</p>';
    let found = null;
    try {
      found = await spotifySearchAny(title, artist);
    } catch (_) {
      found = null;
    }
    if (found && found.id) {
      slot.innerHTML = `<div class="player player--spotify" style="--player-h:152px"><iframe src="https://open.spotify.com/embed/track/${encodeURIComponent(found.id)}?utm_source=generator" title="Spotify player" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe><p class="player-note">${esc(found.name)} &mdash; ${esc(spotifyArtists(found))}. No sound? <a href="https://open.spotify.com/track/${encodeURIComponent(found.id)}" target="_blank" rel="noopener noreferrer">open in Spotify ↗</a></p></div>`;
    } else {
      slot.innerHTML = `<p class="label-note">Could not find that one on Spotify. <a class="text-link" href="https://open.spotify.com/search/${encodeURIComponent([title, artist].filter(Boolean).join(' '))}" target="_blank" rel="noopener noreferrer">Search Spotify ↗</a> or <a class="text-link" href="https://www.youtube.com/results?search_query=${encodeURIComponent([title, artist].filter(Boolean).join(' '))}" target="_blank" rel="noopener noreferrer">search YouTube ↗</a></p>`;
    }
    slot.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    return;
  }

  let src = '';
  let spotifyHeight = 0;
  let spotifyOpen = '';
  let ytOpen = '';

  if (button.dataset.yt) {
    src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(button.dataset.yt)}?autoplay=1&rel=0`;
    ytOpen = `https://www.youtube.com/watch?v=${encodeURIComponent(button.dataset.yt)}`;
  } else if (button.dataset.spotify) {
    const [kind, id] = button.dataset.spotify.split(':');
    src = `https://open.spotify.com/embed/${encodeURIComponent(kind)}/${encodeURIComponent(id)}?utm_source=generator`;
    spotifyHeight = kind === 'track' || kind === 'episode' ? 152 : 352;
    spotifyOpen = `https://open.spotify.com/${encodeURIComponent(kind)}/${encodeURIComponent(id)}`;
  }

  if (!src) return;

  track.hidden = true;
  slot.hidden = false;
  slot.innerHTML = spotifyHeight
    ? `<div class="player player--spotify" style="--player-h:${spotifyHeight}px"><iframe src="${src}" title="Spotify player" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe><p class="player-note">No sound? The Spotify player needs you logged in there &mdash; <a href="${spotifyOpen}" target="_blank" rel="noopener noreferrer">open in Spotify ↗</a></p></div>`
    : `<div class="player"><iframe src="${src}" title="Song player" allow="autoplay; encrypted-media; picture-in-picture; clipboard-write" allowfullscreen></iframe><p class="player-note">No sound? <a href="${ytOpen}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a></p></div>`;
  slot.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* ---------------------------- views ----------------------------- */

function homeView() {
  const samples = SAMPLE_LETTERS.slice(0, 3).map((s) => ({ ...s, link: songLink(findSong(s.title, s.artist)) }));
  const shelf = MOODS.flatMap((m) => SONGS.filter((s) => s.mood === m.id).slice(0, 2));

  return `
  <section class="hero">
    <div class="hero__copy">
      <p class="eyebrow">a tiny website for big feelings</p>
      <h1>Some things are easier to say <span class="hand">with a song.</span></h1>
      <p class="lede">Pick a song, write a few honest words, and TuneLetter turns them into a little letter you can send to someone. No account, no fuss.</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="#/compose">Write a song letter</a>
        <a class="btn btn--ghost" href="#/browse">Browse songs</a>
      </div>
      <p class="hero__note">Your letter is kept in the cloud for 30 days and shared with one link.</p>
    </div>
    <div class="hero__art">
      <span class="vinyl vinyl--xl hero__vinyl" aria-hidden="true"></span>
      <div class="hero__card hero__card--back">${letterCardHTML(samples[1])}</div>
      <div class="hero__card">${letterCardHTML(samples[0])}</div>
    </div>
  </section>

  <section class="steps" aria-label="How it works">
    <article class="step">
      <span class="step__num">01</span>
      <h3>Pick the song</h3>
      <p>The one that says it better than you can. Every song on the shelf already comes with a player — no link to hunt for.</p>
    </article>
    <article class="step">
      <span class="step__num">02</span>
      <h3>Write the note</h3>
      <p>A line, a paragraph, an inside joke. Handwritten energy, zero pressure.</p>
    </article>
    <article class="step">
      <span class="step__num">03</span>
      <h3>Send the link</h3>
      <p>Your letter is saved for 30 days and packed into one link. Text it, post it, or read it out loud.</p>
    </article>
  </section>

  <section class="samples">
    <div class="section-head">
      <h2>Letters people might send</h2>
      <a href="#/compose">Start yours →</a>
    </div>
    <div class="sample-grid">
      ${samples.map((sample, i) => `<div class="sample" style="--tilt:${i % 2 ? 1.6 : -1.4}deg">${letterCardHTML(sample)}</div>`).join('')}
    </div>
  </section>

  <section class="shelf">
    <div class="section-head">
      <h2>A few songs to steal</h2>
      <a href="#/browse">Browse the shelf →</a>
    </div>
    <div class="song-strip">
      ${shelf.map((s) => `<a class="song-pill" href="#/compose?song=${encodeURIComponent(s.title)}&artist=${encodeURIComponent(s.artist)}&mood=${s.mood}"><span class="song-pill__dot" style="--mood:${moodById(s.mood).color}"></span>${esc(s.title)} <span>${esc(s.artist)}</span></a>`).join('')}
    </div>
  </section>

  <section class="cta-band">
    <div>
      <h2>Someone on your mind right now?</h2>
      <p>You already know the song. Send it.</p>
    </div>
    <a class="btn btn--primary" href="#/compose">Write a letter</a>
    <span class="vinyl cta-band__vinyl" aria-hidden="true"></span>
  </section>`;
}

function buildDraft(params) {
  const hasParams = Boolean(params) && ['song', 'artist', 'mood', 'to', 'link'].some((k) => params.get(k));
  const draft = hasParams ? {} : loadDraft();

  if (params) {
    if (params.get('to')) draft.to = params.get('to');
    if (params.get('song')) draft.title = params.get('song');
    if (params.get('artist')) draft.artist = params.get('artist');
    if (params.get('link')) draft.link = params.get('link');
    if (params.get('mood')) draft.mood = params.get('mood');
  }

  if (!draft.link && draft.title) {
    const match = findSong(draft.title, draft.artist);
    if (match) {
      draft.link = songLink(match);
      if (!draft.artist) draft.artist = match.artist;
    }
  }

  draft.mood = draft.mood || 'love';
  draft.stickers = Array.isArray(draft.stickers) ? draft.stickers.slice(0, MAX_STICKERS) : [];
  return draft;
}

function songChosenHTML(draft) {
  const title = String(draft.title || '').trim();
  if (!title) {
    return '<span class="song-chosen__empty">No song yet &mdash; pick one from the shelf. Each one already has a player built in.</span>';
  }
  const link = String(draft.link || '').trim();
  let tag = 'no player yet';
  if (link) {
    tag = youtubeId(link) ? 'YouTube player ready' : spotifyEmbed(link) ? 'Spotify player ready' : 'link attached';
  }
  return `<span class="song-chosen__label">Chosen</span><strong>${esc(title)}</strong>${draft.artist ? `<span class="song-chosen__artist">${esc(draft.artist)}</span>` : ''}<span class="song-chosen__tag ${link ? 'is-ok' : ''}">${link ? '✓ ' : ''}${tag}</span>`;
}

function spotifyPanelHTML() {
  const clientId = spotifyClientId();
  const tokens = loadSpotifyTokens();

  let body;
  if (!tokens) {
    body = `
      <p class="label-note">Without any login you can already browse and search songs, preview them, and send letters with playable players &mdash; that part is complete. Logging in only adds your own Spotify library to pick from.</p>
      <div class="spotify-connect">
        <button type="button" class="btn btn--small btn--spotify" id="spotify-login">Log in with Spotify</button>
        <button type="button" class="text-link" id="spotify-own-app">Use my own Spotify app</button>
        ${readStore(SPOTIFY_CLIENT_KEY) ? '<button type="button" class="text-link" id="spotify-reset-client">Switch to TuneLetter&rsquo;s Spotify app</button>' : ''}
      </div>
      <p class="label-note">If Spotify shows &ldquo;client_id: Invalid&rdquo;, the saved ID is wrong or the app was deleted &mdash; paste the right one below.</p>
      <div id="spotify-setup" hidden>
        <div class="spotify-connect">
          <input id="spotify-client-id" type="text" placeholder="Spotify Client ID" autocomplete="off" spellcheck="false" />
          <button type="button" class="btn btn--small" id="spotify-save-client">Save</button>
        </div>
        <p class="label-note">Add this redirect URI in your Spotify app settings: <code>${esc(spotifyRedirectUri())}</code> <button type="button" class="text-link" id="spotify-copy-redirect">copy</button> &middot; <a class="text-link" href="#/tutorial">step-by-step guide</a></p>
      </div>`;
  } else {
    body = `
      <div class="spotify-connect">
        <span class="label-note" id="spotify-who">Connected to Spotify</span>
        <a class="text-link" href="#/spotify">Browse Spotify music</a>
        <button type="button" class="text-link" id="spotify-logout">Log out</button>
      </div>
      <ul class="spotify-tracks" id="spotify-tracks"><li class="label-note">Loading your music&hellip;</li></ul>`;
  }

  return `
      <div class="field spotify-panel" id="spotify-panel">
        <label>From your Spotify <span class="label-note">optional</span></label>
        ${body}
      </div>`;
}

function composeView(params) {
  const draft = buildDraft(params);
  const ownOpen = Boolean(draft.title && !findSong(draft.title, draft.artist));

  return `
  <section class="page-head">
    <p class="eyebrow">write a song letter</p>
    <h1>Who&rsquo;s it for?</h1>
    <p class="page-sub">Pick a song, write the note. The preview keeps up with you.</p>
  </section>

  <section class="compose">
    <form class="compose__form" id="letter-form" novalidate>
      <div class="field-row">
        <div class="field">
          <label for="f-to">To</label>
          <input id="f-to" name="to" type="text" placeholder="Maya" maxlength="60" autocomplete="off" value="${esc(draft.to || '')}" />
        </div>
        <div class="field">
          <label for="f-from">From</label>
          <input id="f-from" name="from" type="text" placeholder="Nico" maxlength="60" autocomplete="off" value="${esc(draft.from || '')}" />
        </div>
      </div>

      <div class="field song-pick">
        <label for="song-search">The song</label>
        <div class="song-chosen" id="song-chosen" aria-live="polite">${songChosenHTML(draft)}</div>
        <input id="song-search" type="search" placeholder="Search the shelf — title, artist, or mood" maxlength="80" autocomplete="off" spellcheck="false" />
        <ul class="song-options" id="song-options" role="listbox" aria-label="Songs on the shelf"></ul>
        <details class="song-own" id="song-own" ${ownOpen ? 'open' : ''}>
          <summary>Or type a different song / paste your own link</summary>
          <div class="field-row">
            <div class="field">
              <label for="f-title">Song title</label>
              <input id="f-title" name="title" type="text" placeholder="Space Song" maxlength="120" autocomplete="off" value="${esc(draft.title || '')}" />
            </div>
            <div class="field">
              <label for="f-artist">Artist</label>
              <input id="f-artist" name="artist" type="text" placeholder="Beach House" maxlength="120" autocomplete="off" value="${esc(draft.artist || '')}" />
            </div>
          </div>
          <div class="field">
            <label for="f-link">Song link <span class="label-note">optional · YouTube or Spotify</span></label>
            <input id="f-link" name="link" type="url" placeholder="https://open.spotify.com/track/... or https://youtu.be/..." maxlength="400" autocomplete="off" value="${esc(draft.link || '')}" />
            <div class="field-foot">
              <span class="label-note">Shelf songs already carry a YouTube player.</span>
              <button class="text-link" type="button" id="find-spotify">Find it on Spotify ↗</button>
            </div>
          </div>
        </details>
      </div>

      ${spotifyPanelHTML()}

      <div class="field">
        <label id="mood-label">Mood</label>
        <div class="chips" id="mood-chips" role="radiogroup" aria-labelledby="mood-label">
          ${MOODS.map((m) => `<button type="button" class="chip ${draft.mood === m.id ? 'is-active' : ''}" data-mood="${m.id}" style="--mood:${m.color}" aria-pressed="${draft.mood === m.id}">${m.emoji} ${m.label}</button>`).join('')}
        </div>
      </div>

      <div class="field">
        <label for="f-message">Your note</label>
        <textarea id="f-message" name="message" rows="5" maxlength="600" placeholder="Say the thing you'd say if you weren't nervous…">${esc(draft.message || '')}</textarea>
        <div class="field-foot"><span class="label-note">keep it honest, keep it short-ish</span><span id="char-count">0 / 600</span></div>
      </div>

      <div class="field">
        <label id="sticker-label">Stickers <span class="label-note">up to four</span></label>
        <div class="chips" id="sticker-chips" aria-labelledby="sticker-label">
          ${STICKERS.map((s) => {
            const on = draft.stickers.includes(s);
            return `<button type="button" class="chip chip--sticker ${on ? 'is-active' : ''}" data-sticker="${s}" aria-pressed="${on}">${s}</button>`;
          }).join('')}
        </div>
      </div>

      <div class="field field--check">
        <label class="checkline" for="f-hidden">
          <input id="f-hidden" name="hidden" type="checkbox" ${draft.hidden ? 'checked' : ''} />
          <span>Keep it out of the World browser <span class="label-note">only people with the link can open it</span></span>
        </label>
      </div>

      <div class="form-actions">
        <button class="btn btn--primary" type="submit">Create the letter</button>
        <button class="btn btn--ghost" type="button" id="random-song">Surprise me with a song</button>
      </div>
      <p class="form-error" id="form-error" hidden></p>
    </form>

    <aside class="compose__preview" aria-label="Letter preview">
      <span class="preview-label">Live preview</span>
      <div id="preview-slot">${letterCardHTML(draft, { preview: true })}</div>
      <p class="preview-note">Saved to the cloud only when you press Create.</p>
    </aside>
  </section>`;
}

function wireCompose(params) {
  const form = $('#letter-form');
  if (!form) return;

  let draft = buildDraft(params);
  const previewSlot = $('#preview-slot');
  const charCount = $('#char-count');
  const messageEl = form.elements.message;
  const errorEl = $('#form-error');
  const songSearch = $('#song-search');
  const songOptions = $('#song-options');
  const songChosen = $('#song-chosen');

  const readForm = () => {
    draft = {
      ...draft,
      to: form.elements.to.value.trim(),
      from: form.elements.from.value.trim(),
      title: form.elements.title.value.trim(),
      artist: form.elements.artist.value.trim(),
      link: form.elements.link.value.trim(),
      message: messageEl.value,
      hidden: form.elements.hidden.checked
    };
    return draft;
  };

  const renderSongOptions = () => {
    const q = (songSearch.value || '').trim().toLowerCase();
    let list = SONGS.filter((s) => !q || `${s.title} ${s.artist} ${moodById(s.mood).label}`.toLowerCase().includes(q));
    list = q
      ? list.slice(0, 40)
      : list.slice().sort((a, b) => (a.mood === draft.mood ? 0 : 1) - (b.mood === draft.mood ? 0 : 1));
    const current = String(draft.title || '').trim().toLowerCase();
    if (!list.length) {
      songOptions.innerHTML = '<li class="song-options__empty">Nothing by that name on the shelf. Open the line below to type your own song.</li>';
      return;
    }
    songOptions.innerHTML = list.map((s) => {
      const m = moodById(s.mood);
      const on = s.title.toLowerCase() === current;
      return `<li class="song-option-row">
        <button type="button" class="song-option ${on ? 'is-active' : ''}" role="option" aria-selected="${on}" data-title="${esc(s.title)}" data-artist="${esc(s.artist)}" data-link="${esc(songLink(s))}"><span class="song-option__dot" style="--mood:${m.color}"></span><span class="song-option__text"><strong>${esc(s.title)}</strong><span>${esc(s.artist)}</span></span><span class="song-option__mood" title="${esc(m.label)}">${m.emoji}</span></button>
        <button type="button" class="song-option__sp" data-sp-title="${esc(s.title)}" data-sp-artist="${esc(s.artist)}" title="Find on Spotify" aria-label="Find ${esc(s.title)} on Spotify">♫</button>
      </li>`;
    }).join('');
  };

  const syncPreview = () => {
    readForm();
    saveDraft(draft);
    previewSlot.innerHTML = letterCardHTML(draft, { preview: true });
    charCount.textContent = `${messageEl.value.length} / 600`;
    songChosen.innerHTML = songChosenHTML(draft);
    renderSongOptions();
  };

  songOptions.addEventListener('click', async (event) => {
    const spBtn = event.target.closest('.song-option__sp');
    if (spBtn) {
      spBtn.disabled = true;
      spBtn.textContent = '…';
      try {
        const track = await spotifySearchAny(spBtn.dataset.spTitle, spBtn.dataset.spArtist);
        if (!track) {
          toast('Could not find that one on Spotify.');
          return;
        }
        form.elements.title.value = track.name;
        form.elements.artist.value = spotifyArtists(track);
        form.elements.link.value = `https://open.spotify.com/track/${track.id}`;
        syncPreview();
        toast(`Spotify ready: ${track.name}`);
      } catch (_) {
        toast('Spotify search failed. Try logging in again.');
      } finally {
        spBtn.disabled = false;
        spBtn.textContent = '♫';
      }
      return;
    }

    const option = event.target.closest('.song-option');
    if (!option) return;
    form.elements.title.value = option.dataset.title;
    form.elements.artist.value = option.dataset.artist;
    form.elements.link.value = option.dataset.link;
    syncPreview();
    toast(`Added "${option.dataset.title}"`);
  });

  const setMoodChips = (mood) => {
    $$('#mood-chips .chip').forEach((chip) => {
      const on = chip.dataset.mood === mood;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-pressed', String(on));
    });
  };

  form.addEventListener('input', syncPreview);
  form.addEventListener('change', syncPreview);

  $('#mood-chips').addEventListener('click', (event) => {
    const chip = event.target.closest('[data-mood]');
    if (!chip) return;
    draft.mood = chip.dataset.mood;
    setMoodChips(draft.mood);
    syncPreview();
  });

  $('#sticker-chips').addEventListener('click', (event) => {
    const chip = event.target.closest('[data-sticker]');
    if (!chip) return;
    const sticker = chip.dataset.sticker;
    const index = draft.stickers.indexOf(sticker);
    if (index >= 0) {
      draft.stickers.splice(index, 1);
    } else if (draft.stickers.length >= MAX_STICKERS) {
      toast('Four stickers is plenty.');
      return;
    } else {
      draft.stickers.push(sticker);
    }
    const on = draft.stickers.includes(sticker);
    chip.classList.toggle('is-active', on);
    chip.setAttribute('aria-pressed', String(on));
    syncPreview();
  });

  $('#find-spotify').addEventListener('click', () => {
    const query = [form.elements.title.value.trim(), form.elements.artist.value.trim()].filter(Boolean).join(' ');
    if (!query) {
      toast('Type a song title first.');
      form.elements.title.focus();
      return;
    }
    window.open(`https://open.spotify.com/search/${encodeURIComponent(query)}`, '_blank', 'noopener');
  });

  function wireSpotifyPanel() {
    const copyRedirect = $('#spotify-copy-redirect');
    if (copyRedirect) {
      copyRedirect.addEventListener('click', async () => {
        const ok = await copyText(spotifyRedirectUri());
        toast(ok ? 'Redirect URI copied' : 'Copy failed — select it by hand');
      });
    }

    const save = $('#spotify-save-client');
    if (save) {
      save.addEventListener('click', () => {
        const input = $('#spotify-client-id');
        const id = input ? input.value.trim() : '';
        if (!id) {
          toast('Paste the Client ID first.');
          return;
        }
        if (!looksLikeClientId(id)) {
          toast('A Client ID is 32 letters and numbers. Copy the Client ID (not the secret) from your Spotify app.');
          return;
        }
        setSpotifyClientId(id);
        toast('Spotify Client ID saved');
        renderSpotifyPanel();
      });
    }

    const ownApp = $('#spotify-own-app');
    if (ownApp) {
      ownApp.addEventListener('click', () => {
        const setup = $('#spotify-setup');
        if (setup) setup.hidden = false;
      });
    }

    const resetClient = $('#spotify-reset-client');
    if (resetClient) {
      resetClient.addEventListener('click', () => {
        setSpotifyClientId('');
        toast('Using TuneLetter’s Spotify app.');
        renderSpotifyPanel();
      });
    }

    const login = $('#spotify-login');
    if (login) {
      login.addEventListener('click', () => {
        spotifyLogin();
      });
    }

    const logout = $('#spotify-logout');
    if (logout) {
      logout.addEventListener('click', () => {
        clearSpotifyTokens();
        renderSpotifyPanel();
      });
    }

    const list = $('#spotify-tracks');
    if (list) {
      list.addEventListener('click', (event) => {
        const hear = event.target.closest('[data-hear]');
        if (hear) {
          const row = hear.closest('.spotify-track');
          const old = row.querySelector('.spotify-track__player');
          if (old) {
            old.remove();
            return;
          }
          const player = document.createElement('div');
          player.className = 'player player--spotify spotify-track__player';
          player.style.setProperty('--player-h', '152px');
          player.innerHTML = `<iframe src="https://open.spotify.com/embed/track/${encodeURIComponent(hear.dataset.hear)}?utm_source=generator" title="Spotify player" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
          row.appendChild(player);
          return;
        }
        const use = event.target.closest('[data-use]');
        if (use) {
          form.elements.title.value = use.dataset.title;
          form.elements.artist.value = use.dataset.artist;
          form.elements.link.value = `https://open.spotify.com/track/${use.dataset.use}`;
          syncPreview();
          toast('Song added to the letter');
        }
      });
      loadSpotifyLibrary();
    }
  }

  function renderSpotifyPanel() {
    const panel = $('#spotify-panel');
    if (!panel) return;
    panel.outerHTML = spotifyPanelHTML();
    wireSpotifyPanel();
  }

  async function loadSpotifyLibrary() {
    const list = $('#spotify-tracks');
    if (!list) return;
    try {
      const [me, top, saved] = await Promise.all([
        spotifyApi('/me'),
        spotifyApi('/me/top/tracks?limit=25&time_range=medium_term'),
        spotifyApi('/me/tracks?limit=25')
      ]);
      const seen = new Set();
      const tracks = [];
      [...(top.items || []), ...((saved.items || []).map((item) => item.track))].forEach((track) => {
        if (!track || !track.id || seen.has(track.id)) return;
        seen.add(track.id);
        tracks.push(track);
      });
      const who = $('#spotify-who');
      if (who) who.textContent = `Connected as ${me.display_name || 'you'}`;
      if (!list.isConnected) return;
      if (!tracks.length) {
        list.innerHTML = '<li class="label-note">Nothing here yet &mdash; save a few songs on Spotify first.</li>';
        return;
      }
      list.innerHTML = tracks.map((track) => {
        const artists = track.artists.map((a) => a.name).join(', ');
        return `
        <li class="spotify-track">
          <div class="spotify-track__meta">
            <strong>${esc(track.name)}</strong>
            <span>${esc(artists)}</span>
          </div>
          <button type="button" class="track__play track__play--spotify" data-hear="${esc(track.id)}" aria-label="Hear ${esc(track.name)}">♫</button>
          <button type="button" class="text-link" data-use="${esc(track.id)}" data-title="${esc(track.name)}" data-artist="${esc(artists)}">Use</button>
        </li>`;
      }).join('');
    } catch (error) {
      if (!list.isConnected) return;
      list.innerHTML = spotifyErrorHTML(error);
    }
  }

  wireSpotifyPanel();

  $('#random-song').addEventListener('click', () => {
    const song = SONGS[Math.floor(Math.random() * SONGS.length)];
    form.elements.title.value = song.title;
    form.elements.artist.value = song.artist;
    form.elements.link.value = songLink(song);
    draft.mood = song.mood;
    setMoodChips(draft.mood);
    syncPreview();
    toast(`Try this one: ${song.title}`);
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    readForm();

    const fail = (message) => {
      errorEl.textContent = message;
      errorEl.hidden = false;
      errorEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };

    if (!draft.title) return fail('Pick a song first — even just the title.');
    if (!draft.message.trim()) return fail('Write a few words. It does not have to be perfect.');
    if (draft.link) {
      try {
        new URL(draft.link);
      } catch (_) {
        return fail('That song link looks incomplete. Full links only, or leave it empty.');
      }
    }

    errorEl.hidden = true;

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn && submitBtn.disabled) return;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Saving…';
    }

    const localLetter = { ...draft, createdAt: Date.now() };
    let saved = null;
    try {
      saved = await cloudSave(localLetter);
    } catch (_) {
      saved = null;
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Create the letter';
    }

    clearDraft();

    if (saved && saved.id) {
      const letter = {
        ...draft,
        id: saved.id,
        cloudId: saved.id,
        createdAt: saved.createdAt || localLetter.createdAt,
        expiresAt: saved.expiresAt
      };
      addToHistory(letter);
      history.pushState(null, '', `/letter/${encodeURIComponent(saved.id)}`);
      render();
    } else {
      const letter = { ...localLetter, id: newId() };
      addToHistory(letter);
      toast('Cloud is out of reach — letter packed into the link instead.');
      location.hash = `#/letter?d=${encodeLetter(letter)}`;
    }
  });

  syncPreview();
}

function sealedMeta(data) {
  const created = data.createdAt ? new Date(data.createdAt) : null;
  return created && !Number.isNaN(created.getTime())
    ? `sealed ${created.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })} · `
    : '';
}

function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapCanvasLines(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// Canvas cannot read CSS variables, so resolve a mood's color to a real value.
function moodCanvasColor(mood) {
  const raw = (mood && mood.color) || '#2b221d';
  const match = raw.match(/var\(\s*(--[\w-]+)\s*\)/);
  if (!match) return raw;
  return getComputedStyle(document.documentElement).getPropertyValue(match[1]).trim() || '#d34d73';
}

// Loads the YouTube thumbnail for a video id so it can be drawn on the canvas
// (crossOrigin keeps the canvas clean for toBlob). Resolves to null on failure.
function loadStoryThumb(ytId) {
  if (!ytId) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `https://i.ytimg.com/vi/${encodeURIComponent(ytId)}/mqdefault.jpg`;
  });
}

// Draws a 1080x1920 story image of one letter: paper background, the letter card,
// the song pill, the video picture and the link at the bottom. Returns the canvas.
async function storyCanvas(data = {}) {
  const thumb = await loadStoryThumb(youtubeId(data.link));
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const mood = moodById(data.mood);
  const moodColor = moodCanvasColor(mood);
  const ink = '#2b221d';
  const muted = '#8b7c6f';
  const hand = '"Caveat", "Segoe Print", cursive';
  const body = '"Karla", "Segoe UI", sans-serif';
  const display = '"Fraunces", Georgia, serif';

  ctx.fillStyle = '#f3e9d8';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(43, 34, 29, 0.06)';
  for (let y = 36; y < H; y += 48) {
    for (let x = 36; x < W; x += 48) {
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.beginPath();
  ctx.fillStyle = ink;
  ctx.arc(104, 132, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(251, 245, 234, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(104, 132, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#d34d73';
  ctx.beginPath();
  ctx.arc(104, 132, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = ink;
  ctx.font = `600 56px ${display}`;
  ctx.textBaseline = 'middle';
  ctx.fillText('TuneLetter', 168, 136);

  const x = 72;
  const w = W - 144;
  const pad = 64;
  const top = 300;
  const msgFont = `500 46px ${hand}`;
  ctx.font = msgFont;
  let msgLines = wrapCanvasLines(ctx, data.message || '', w - pad * 2 - 8);
  const maxMsg = thumb ? 6 : 10;
  if (msgLines.length > maxMsg) msgLines = [...msgLines.slice(0, maxMsg - 1), '…'];
  const msgTop = top + 236;
  const pillH = 140;
  const pillTop = msgTop + msgLines.length * 62 + 44;
  const videoW = w - pad * 2;
  const videoH = Math.round((videoW * 9) / 16);
  const videoTop = pillTop + pillH + 36;
  const noteY = videoTop + videoH + 48;
  const fromY = thumb ? noteY + 70 : pillTop + pillH + 84;
  const bottom = fromY + 40;
  const h = bottom - top;

  ctx.save();
  ctx.shadowColor = 'rgba(43, 34, 29, 0.16)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#fffaf0';
  roundRectPath(ctx, x, top, w, h, 30);
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundRectPath(ctx, x, top, w, h, 30);
  ctx.clip();
  ctx.fillStyle = moodColor;
  ctx.fillRect(x, top, 14, h);
  ctx.restore();

  ctx.strokeStyle = moodColor;
  ctx.lineWidth = 3;
  roundRectPath(ctx, x, top, w, h, 30);
  ctx.stroke();

  ctx.save();
  ctx.globalAlpha = 0.3;
  ctx.fillStyle = moodColor;
  ctx.fillRect(W / 2 - 92, top - 14, 184, 38);
  ctx.restore();

  const left = x + pad;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = muted;
  ctx.font = `700 26px ${body}`;
  const prevSpacing = ctx.letterSpacing;
  ctx.letterSpacing = '6px';
  ctx.fillText('A SONG FOR', left, top + 78);
  ctx.letterSpacing = prevSpacing || '0px';

  ctx.fillStyle = moodColor;
  ctx.font = `500 90px ${hand}`;
  ctx.fillText(data.to || 'you', left - 2, top + 168);

  const tagText = `${mood.emoji} ${mood.label}`;
  ctx.font = `600 30px ${body}`;
  const tagW = ctx.measureText(tagText).width + 56;
  const tagX = x + w - pad - tagW;
  ctx.fillStyle = '#fffaf0';
  roundRectPath(ctx, tagX, top + 46, tagW, 58, 29);
  ctx.fill();
  ctx.strokeStyle = moodColor;
  ctx.lineWidth = 2;
  roundRectPath(ctx, tagX, top + 46, tagW, 58, 29);
  ctx.stroke();
  ctx.fillStyle = moodColor;
  ctx.textAlign = 'center';
  ctx.fillText(tagText, tagX + tagW / 2, top + 85);
  ctx.textAlign = 'left';

  ctx.font = msgFont;
  ctx.fillStyle = ink;
  let yy = msgTop;
  for (const line of msgLines) {
    ctx.fillText(line, left, yy);
    yy += 62;
  }

  const pillW = w - pad * 2;
  ctx.fillStyle = '#f3e9d8';
  roundRectPath(ctx, left, pillTop, pillW, pillH, 26);
  ctx.fill();

  const vx = left + 66;
  const vy = pillTop + pillH / 2;
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.arc(vx, vy, 33, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(vx, vy, 23, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = moodColor;
  ctx.beginPath();
  ctx.arc(vx, vy, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = ink;
  ctx.font = `700 40px ${body}`;
  ctx.fillText(data.title || 'Untitled song', vx + 62, vy - 8);
  if (data.artist) {
    ctx.fillStyle = muted;
    ctx.font = `500 32px ${body}`;
    ctx.fillText(data.artist, vx + 62, vy + 38);
  }

  const px = left + pillW - 70;
  ctx.fillStyle = moodColor;
  ctx.beginPath();
  ctx.arc(px, vy, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(px - 12, vy - 18);
  ctx.lineTo(px - 12, vy + 18);
  ctx.lineTo(px + 20, vy);
  ctx.closePath();
  ctx.fill();

  if (thumb) {
    ctx.save();
    roundRectPath(ctx, left, videoTop, videoW, videoH, 22);
    ctx.clip();
    ctx.fillStyle = '#12100e';
    ctx.fillRect(left, videoTop, videoW, videoH);
    const scale = Math.max(videoW / thumb.naturalWidth, videoH / thumb.naturalHeight);
    const tw = thumb.naturalWidth * scale;
    const th = thumb.naturalHeight * scale;
    ctx.drawImage(thumb, left + (videoW - tw) / 2, videoTop + (videoH - th) / 2, tw, th);
    const cx = left + videoW / 2;
    const cy = videoTop + videoH / 2;
    ctx.fillStyle = 'rgba(20, 18, 16, 0.55)';
    ctx.beginPath();
    ctx.arc(cx, cy, 64, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy - 26);
    ctx.lineTo(cx - 16, cy + 26);
    ctx.lineTo(cx + 30, cy);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.font = `500 32px ${body}`;
    ctx.fillStyle = muted;
    const lead = 'No sound? ';
    ctx.fillText(lead, left, noteY);
    ctx.fillStyle = '#5c4f45';
    ctx.fillText('Open on YouTube ↗', left + ctx.measureText(lead).width, noteY);
  }

  const dateText = new Date(data.createdAt || Date.now()).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  ctx.fillStyle = '#5c4f45';
  ctx.font = `500 48px ${hand}`;
  const fromText = `from ${data.from || 'a friend'}`;
  ctx.fillText(fromText, left, fromY);
  let metaX = left + ctx.measureText(fromText).width + 18;
  ctx.fillStyle = muted;
  ctx.font = `500 30px ${body}`;
  ctx.fillText(`· ${dateText}`, metaX, fromY - 4);
  metaX += ctx.measureText(`· ${dateText}`).width + 16;
  const stickers = (data.stickers || []).join(' ');
  if (stickers) {
    ctx.font = `500 40px ${body}`;
    ctx.fillText(stickers, metaX, fromY - 2);
  }

  if (data.id) {
    ctx.textAlign = 'right';
    ctx.fillStyle = '#5c4f45';
    ctx.font = `600 30px ${body}`;
    ctx.fillText('Open ↗', x + w - pad, fromY);
    const openW = ctx.measureText('Open ↗').width;
    ctx.fillRect(x + w - pad - openW, fromY + 6, openW, 2);
    ctx.textAlign = 'left';
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = muted;
  ctx.font = `600 30px ${body}`;
  ctx.fillText(data.id ? `tuneletter.netlify.app/letter/${data.id}` : location.host, W / 2, bottom + 90);
  ctx.textAlign = 'left';

  return canvas;
}

async function storyBlob(data) {
  const canvas = await storyCanvas(data);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('empty image'))), 'image/png');
  });
}

function letterViewHTML(data, metaText, opts = {}) {
  return `
  <section class="letter-view">
    <p class="eyebrow center">a song letter</p>
    ${letterCardHTML(data)}
    <div class="letter-actions">
      <button class="btn btn--primary" type="button" id="copy-link">Copy letter link</button>
      ${opts.shareable ? '<button class="btn btn--ghost" type="button" id="share-story">Share as story image</button>' : ''}
      <a class="btn btn--ghost" href="#/compose?to=${encodeURIComponent(data.from || '')}">Write one back</a>
    </div>
    ${opts.shareable ? '<p class="letter-share-note">Post the image to your Instagram or Facebook story, then add the song with their music sticker.</p>' : ''}
    <p class="letter-meta">${metaText}</p>
  </section>`;
}

function lostLetterHTML(title, text) {
  return `
    <section class="empty-state">
      <span class="empty-state__art" aria-hidden="true">💌</span>
      <h1>${title}</h1>
      <p>${text}</p>
      <a class="btn btn--primary" href="#/compose">Write a letter</a>
    </section>`;
}

function letterView(params) {
  const cloudId = params.get('id');
  if (cloudId && /^[A-Za-z0-9_-]{4,40}$/.test(cloudId)) {
    return `
    <section class="letter-view" id="cloud-letter">
      <p class="eyebrow center">a song letter</p>
      <div class="empty-state empty-state--small">
        <span class="empty-state__art" aria-hidden="true">💌</span>
        <h2>Opening your letter&hellip;</h2>
      </div>
    </section>`;
  }

  const encoded = params.get('d');
  const data = encoded ? decodeLetter(encoded) : null;

  if (!data) {
    return lostLetterHTML(
      'This letter got lost in the mail.',
      'The link is missing a piece, or it was never finished. No worries — a new one takes a minute.'
    );
  }

  return letterViewHTML(data, `${sealedMeta(data)}kept entirely inside this link`);
}

async function wireLetter(params) {
  const holder = $('#cloud-letter');
  if (!holder) return;

  const result = await cloudLoad(params.get('id') || '');
  if (!document.body.contains(holder)) return;

  if (result.error) {
    holder.innerHTML = `
      <p class="eyebrow center">a song letter</p>
      <div class="empty-state empty-state--small">
        <span class="empty-state__art" aria-hidden="true">📡</span>
        <h2>Could not reach the letter shelf</h2>
        <p>Check your connection and try again.</p>
        <button class="btn btn--primary" type="button" id="retry-letter">Try again</button>
      </div>`;
    const retry = $('#retry-letter');
    if (retry) retry.addEventListener('click', () => wireLetter(params));
    return;
  }

  if (result.missing) {
    holder.outerHTML = lostLetterHTML(
      'This letter has faded away.',
      'Letters stay saved for 30 days, then they are gone. This one is past its date, or the link has a typo. You can always write a new one.'
    );
    return;
  }

  const data = result.letter;
  const expires = data.expiresAt ? new Date(data.expiresAt) : null;
  const until = expires && !Number.isNaN(expires.getTime())
    ? `saved in the cloud until ${expires.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}`
    : 'saved in the cloud for 30 days';
  holder.outerHTML = letterViewHTML(data, `${sealedMeta(data)}${until}`, { shareable: true });

  const share = $('#share-story');
  if (share) {
    const caption = `“${data.title || 'A song'}”${data.artist ? ` by ${data.artist}` : ''} – a song letter from TuneLetter ${location.origin}/letter/${encodeURIComponent(data.id || '')}`;

    const download = (blob) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'tuneletter-story.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('Image saved – post it to your story.');
    };

    let storyPromise = null;
    const ensureStory = () => {
      if (!storyPromise) {
        storyPromise = (async () => {
          if (document.fonts && document.fonts.ready) await document.fonts.ready;
          const blob = await storyBlob(data);
          return new File([blob], 'tuneletter-story.png', { type: 'image/png' });
        })().catch(() => null);
      }
      return storyPromise;
    };
    ensureStory(); // get the image ready while the person reads the letter

    share.addEventListener('click', async () => {
      const label = share.textContent;
      share.disabled = true;
      share.textContent = 'Making the image…';
      try {
        const file = await ensureStory();
        if (!file) {
          toast('Could not make the image.');
          return;
        }
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ files: [file], text: caption });
            toast('Pick Instagram or Facebook in the share sheet.');
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
            // share refused (often an expired tap) – fall through to the download
          }
        }
        download(file);
      } finally {
        share.disabled = false;
        share.textContent = label;
      }
    });
  }

  // Prefer the clean /letter/<id> address so copied links survive apps that strip #.
  if (/^https?:$/.test(location.protocol) && !/^\/letter\//.test(location.pathname)) {
    history.replaceState(null, '', `/letter/${encodeURIComponent(data.id || params.get('id') || '')}`);
  }
}

function browseView(params) {
  const mood = params.get('mood') || 'all';
  const list = SONGS.filter((song) => mood === 'all' || song.mood === mood);

  return `
  <section class="page-head">
    <p class="eyebrow">the song shelf</p>
    <h1>Songs that say it for you</h1>
    <p class="page-sub">Every song already comes with a player attached. Preview one here, then send it with your note.</p>
  </section>

  <div class="browse-filters">
    <a class="chip ${mood === 'all' ? 'is-active' : ''}" href="#/browse">all</a>
    ${MOODS.map((m) => `<a class="chip ${mood === m.id ? 'is-active' : ''}" href="#/browse?mood=${m.id}">${m.emoji} ${m.label}</a>`).join('')}
  </div>

  <p class="browse-spotify"><a class="text-link" href="#/spotify">♫ Browse Spotify music →</a></p>

  <div class="song-grid">
    ${list.map((song) => {
      const m = moodById(song.mood);
      return `
      <article class="song-card" style="--mood:${m.color}">
        <span class="song-card__mood">${m.emoji} ${m.label}</span>
        <h3>${esc(song.title)}</h3>
        <p>${esc(song.artist)}</p>
        <div class="song-card__actions">
          <a class="btn btn--small btn--ghost" href="#/compose?song=${encodeURIComponent(song.title)}&artist=${encodeURIComponent(song.artist)}&mood=${song.mood}">Use this song</a>
          ${song.yt ? `<button class="btn btn--small btn--ghost song-card__preview" type="button" data-preview="${esc(song.yt)}" aria-label="Preview ${esc(song.title)}">▶ Preview</button>` : ''}
          <button class="btn btn--small btn--ghost song-card__preview" type="button" data-sp-preview="${esc(song.title)}" data-sp-artist="${esc(song.artist)}" aria-label="Preview ${esc(song.title)} on Spotify">♫ Spotify</button>
        </div>
        <div class="song-card__player player-slot" hidden></div>
      </article>`;
    }).join('')}
  </div>`;
}

/* ---------------------- spotify browse ---------------------- */

function spotifyErrorHTML(error) {
  if (error && (error.status === 403 || error.status === 401)) {
    return `<li class="label-note spotify-note">
      Spotify is not letting this account in yet (error ${esc(String(error.status))}). TuneLetter&rsquo;s Spotify app is on Spotify&rsquo;s Personal tier, so only accounts added to it by its owner (up to five) can read a library.
      <br /><a class="text-link" href="https://open.spotify.com/collection/tracks" target="_blank" rel="noopener noreferrer">Open your library on Spotify ↗</a>
      <br />Or make your own free Spotify app and paste its Client ID under &ldquo;Use my own Spotify app&rdquo; in the composer. Searching and previewing still work here.
    </li>`;
  }
  return `<li class="label-note">Could not load that from Spotify. ${esc(error.message || '')}</li>`;
}

function spotifyView() {
  const tokens = loadSpotifyTokens();

  return `
  <section class="page-head">
    <p class="eyebrow">spotify shelf</p>
    <h1>Browse Spotify music</h1>
    <p class="page-sub">${tokens
      ? 'Search the whole catalog, or start from the music you already love. Every song can go straight into a letter.'
      : 'Search and preview right here &mdash; no login needed. Every song can go straight into a letter.'}</p>
  </section>

  <form class="spotify-search" id="spotify-search-form">
    <input id="spotify-search" type="search" placeholder="Search a song or artist…" autocomplete="off" aria-label="Search Spotify" />
    <button class="btn btn--small btn--spotify" type="submit">Search</button>
  </form>

  <div class="chips" id="spotify-shortcuts">
    <button class="chip" type="button" data-spotify-shelf="trending">🔥 Trending now</button>
    ${tokens
      ? `<button class="chip" type="button" data-spotify-shelf="top">✨ Your top tracks</button>
    <button class="chip" type="button" data-spotify-shelf="liked">💚 Liked songs</button>
    <button class="chip" type="button" data-spotify-shelf="playlists">📂 Your playlists</button>`
      : `<a class="chip" href="#/compose">Log in for your library</a>`}
  </div>

  <ul class="spotify-tracks spotify-tracks--wide" id="spotify-results">
    <li class="label-note">Search, or pick a shelf above.</li>
  </ul>`;
}

function spotifyTrackRow(track) {
  const artists = spotifyArtists(track);
  const params = `song=${encodeURIComponent(track.name)}&artist=${encodeURIComponent(artists)}&link=${encodeURIComponent(`https://open.spotify.com/track/${track.id}`)}`;
  return `
  <li class="spotify-track">
    <div class="spotify-track__meta">
      <strong>${esc(track.name)}</strong>
      <span>${esc(artists)}</span>
    </div>
    <button type="button" class="track__play track__play--spotify" data-hear="${esc(track.id)}" aria-label="Hear ${esc(track.name)}">♫</button>
    <a class="text-link" href="#/compose?${params}">Use</a>
  </li>`;
}

function spotifyPlaylistRow(playlist) {
  return `
  <li class="spotify-track">
    <div class="spotify-track__meta">
      <strong>${esc(playlist.name)}</strong>
      <span>${esc((playlist.owner && playlist.owner.display_name) || '')} · ${playlist.tracks ? playlist.tracks.total : 0} songs</span>
    </div>
    <button type="button" class="text-link" data-playlist="${esc(playlist.id)}">Open</button>
  </li>`;
}

async function wireSpotifyView() {
  const results = $('#spotify-results');
  if (!results) return;

  const run = async (load) => {
    results.innerHTML = '<li class="label-note">Loading Spotify music…</li>';
    try {
      results.innerHTML = await load();
    } catch (error) {
      results.innerHTML = spotifyErrorHTML(error);
    }
  };

  const trackList = (tracks) => {
    const html = tracks.filter((track) => track && track.id).map(spotifyTrackRow).join('');
    return html || '<li class="label-note">Nothing here yet.</li>';
  };

  const tokens = loadSpotifyTokens();

  $('#spotify-search-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const query = $('#spotify-search').value.trim();
    if (!query) return;
    run(async () => {
      if (!tokens) return trackList((await spotifyCatalog(`?q=${encodeURIComponent(query)}`)).tracks || []);
      const data = await spotifyApi(`/search?type=track&limit=12&q=${encodeURIComponent(query)}`);
      return trackList((data.tracks && data.tracks.items) || []);
    });
  });

  $('#spotify-shortcuts').addEventListener('click', (event) => {
    const chip = event.target.closest('[data-spotify-shelf]');
    if (!chip) return;
    const shelf = chip.dataset.spotifyShelf;
    if (shelf === 'trending') {
      const embed = (id, title) => `<li class="spotify-trend"><iframe src="https://open.spotify.com/embed/playlist/${id}?utm_source=generator" title="${title}" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></li>`;
      results.innerHTML = `<li class="label-note">What the world is playing, straight from Spotify. Press play inside the player.</li>${embed('37i9dQZEVXbMDoHDwVN2tF', 'Top 50 - Global')}${embed('37i9dQZF1DXcBWIGoYBM5M', "Today's Top Hits")}`;
      return;
    }
    if (shelf === 'top') {
      run(async () => trackList(((await spotifyApi('/me/top/tracks?limit=25&time_range=medium_term')).items) || []));
    } else if (shelf === 'liked') {
      run(async () => trackList((((await spotifyApi('/me/tracks?limit=50')).items) || []).map((item) => item.track)));
    } else if (shelf === 'playlists') {
      run(async () => {
        const items = (await spotifyApi('/me/playlists?limit=25')).items || [];
        return items.map(spotifyPlaylistRow).join('') || '<li class="label-note">No playlists on this account.</li>';
      });
    }
  });

  results.addEventListener('click', async (event) => {
    const hear = event.target.closest('[data-hear]');
    if (hear) {
      const row = hear.closest('.spotify-track');
      const old = row.querySelector('.spotify-track__player');
      if (old) {
        old.remove();
        return;
      }
      const player = document.createElement('div');
      player.className = 'spotify-track__player';
      player.innerHTML = spotifyPlayerHTML(hear.dataset.hear);
      row.appendChild(player);
      return;
    }

    const open = event.target.closest('[data-playlist]');
    if (open) {
      run(async () => {
        const data = await spotifyApi(`/playlists/${encodeURIComponent(open.dataset.playlist)}/tracks?limit=50&fields=${encodeURIComponent('items(track(id,name,artists(name)))')}`);
        return trackList(((data.items) || []).map((item) => item.track));
      });
    }
  });
}

function worldView() {
  return `
  <section class="page-head">
    <p class="eyebrow">the world browser</p>
    <h1>Letters from everywhere</h1>
    <p class="page-sub">Real letters people sent, kept for 30 days. Search by the name a letter was written for.</p>
  </section>

  <form class="world-search" id="world-search-form" role="search">
    <input id="world-search" type="search" placeholder="Search a name…" autocomplete="off" aria-label="Search letters by the name they are for" />
    <button class="btn btn--small" type="submit">Search</button>
  </form>

  <p class="label-note" id="world-status">Loading letters…</p>
  <div class="world-grid" id="world-list"></div>`;
}

function worldCardHTML(letter) {
  const m = moodById(letter.mood);
  const date = new Date(letter.createdAt || Date.now()).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const message = String(letter.message || '');
  const excerpt = message.length > 150 ? `${message.slice(0, 150).trim()}…` : message;
  const stickers = Array.isArray(letter.stickers) && letter.stickers.length ? letter.stickers.join(' ') : '';
  const yt = youtubeId(letter.link);
  const sp = spotifyEmbed(letter.link);
  const searchable = Boolean(letter.title) && !yt && !sp;
  const play = yt
    ? `<button class="track__play" type="button" data-yt="${esc(yt)}" aria-label="Play ${esc(letter.title || 'the song')}">▶</button>`
    : sp
      ? `<button class="track__play track__play--spotify" type="button" data-spotify="${esc(sp.kind)}:${esc(sp.id)}" aria-label="Play ${esc(letter.title || 'the song')} on Spotify">♫</button>`
      : searchable
        ? `<button class="track__play track__play--spotify" type="button" data-sp-search data-title="${esc(letter.title)}" data-artist="${esc(letter.artist || '')}" aria-label="Find and play ${esc(letter.title)}">♫</button>`
        : '';

  return `
  <article class="world-card" style="--mood:${m.color}">
    <div class="world-card__head">
      <span class="world-card__to">to ${esc(letter.to || 'someone')}</span>
      <span class="world-card__mood">${m.emoji} ${m.label}</span>
    </div>
    <p class="world-card__message">${esc(excerpt)}</p>
    <div class="track world-card__song">
      <span class="vinyl vinyl--sm" aria-hidden="true"></span>
      <span class="track__meta">
        <span class="track__title">${esc(letter.title || 'Untitled song')}</span>
        ${letter.artist ? `<span class="track__artist">${esc(letter.artist)}</span>` : ''}
      </span>
      ${play}
    </div>
    ${(yt || sp || searchable) ? '<div class="player-slot" hidden></div>' : ''}
    <div class="world-card__foot">
      <span>from ${esc(letter.from || 'someone')} · ${date}${stickers ? ` · ${stickers}` : ''}</span>
      <a class="text-link" href="#/letter?id=${encodeURIComponent(letter.id)}">Open ↗</a>
    </div>
  </article>`;
}

async function wireWorld() {
  const list = $('#world-list');
  if (!list) return;

  const status = $('#world-status');
  const input = $('#world-search');
  const form = $('#world-search-form');
  let latest = 0;

  const load = async (query) => {
    const seq = ++latest;
    status.textContent = 'Loading letters…';
    try {
      const res = await fetch(`/api/letters?list=1&q=${encodeURIComponent(query)}`, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (seq !== latest) return;
      const letters = data.letters || [];
      list.innerHTML = letters.map(worldCardHTML).join('');
      status.textContent = letters.length
        ? `${letters.length} letter${letters.length === 1 ? '' : 's'}${query ? ` for “${query}”` : ''}`
        : (query ? `No letters for “${query}” yet.` : 'No letters yet. Be the first to send one.');
    } catch (_) {
      if (seq !== latest) return;
      list.innerHTML = '';
      status.innerHTML = 'Could not reach the letter shelf. <button class="text-link" type="button" id="world-retry">Try again</button>';
      const retry = $('#world-retry');
      if (retry) retry.addEventListener('click', () => load(input.value.trim()));
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    load(input.value.trim());
  });

  let timer = null;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => load(input.value.trim()), 300);
  });

  await load('');
}

function historyView() {
  const entries = loadHistory();

  const body = entries.length
    ? `<div class="history-list">
        ${entries.map((entry) => {
          const m = moodById(entry.mood);
          const date = new Date(entry.createdAt || Date.now()).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
          return `
          <article class="history-item">
            <div class="history-item__main">
              <span class="history-item__song">${esc(entry.title)} <em>${esc(entry.artist || '')}</em></span>
              <span class="history-item__meta">to ${esc(entry.to || 'someone')} · ${date} · ${m.emoji} ${m.label}</span>
            </div>
            <div class="history-item__actions">
              <a class="btn btn--small btn--primary" href="${entry.cloudId ? `/letter/${encodeURIComponent(entry.cloudId)}` : `#/letter?d=${encodeLetter(entry)}`}">Open</a>
              <button class="btn btn--small btn--ghost" type="button" data-delete="${esc(entry.id || '')}">Delete</button>
            </div>
          </article>`;
        }).join('')}
      </div>
      <div class="history-foot"><button class="btn btn--ghost" id="clear-history" type="button">Clear all letters</button></div>`
    : `<div class="empty-state empty-state--small">
        <span class="empty-state__art" aria-hidden="true">💌</span>
        <h2>No letters yet</h2>
        <p>The ones you write will wait here, in this browser.</p>
        <a class="btn btn--primary" href="#/compose">Write your first</a>
      </div>`;

  return `
  <section class="page-head">
    <p class="eyebrow">your letters</p>
    <h1>Written and waiting</h1>
    <p class="page-sub">Saved in this browser only. Clearing your data clears these too.</p>
  </section>
  ${body}`;
}

function tutorialView() {
  const site = 'https://tuneletter.netlify.app/';
  const fbCaption = `Send a song with a letter 📀💌 TuneLetter turns a song and a few honest words into one link you can text or post. No account needed. Pick a song, write the note, send the link: ${site}`;

  return `
  <section class="page-head">
    <p class="eyebrow">tutorials</p>
    <h1>How to do the fiddly bits</h1>
    <p class="page-sub">Short, numbered, no screenshots required.</p>
  </section>

  <div class="prose">
    <h2>Connect your own Spotify app (the Client ID)</h2>
    <p>You only need this if you want to log in with Spotify. The site already works without it.</p>
    <ol class="tutorial-steps">
      <li>Open <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener noreferrer">developer.spotify.com/dashboard ↗</a> and log in with your Spotify account.</li>
      <li>Click <strong>Create app</strong>.</li>
      <li>Give it any name (like <em>My TuneLetter</em>) and a one-line description.</li>
      <li>For <strong>Website</strong>, paste <code>${esc(site)}</code>.</li>
      <li>For <strong>Redirect URI</strong>, paste exactly this and press Add: <code id="tutorial-redirect">${esc(spotifyRedirectUri())}</code> <button type="button" class="text-link" data-copy-target="#tutorial-redirect">copy</button><br />Spotify refuses <code>localhost</code> addresses, so use the live site address.</li>
      <li>Tick the box that says you agree to the Developer Terms, then <strong>Save</strong>.</li>
      <li>Open the new app → <strong>Settings</strong> → copy the <strong>Client ID</strong>. (Not the Client Secret &mdash; that one stays private.)</li>
      <li>Back on TuneLetter: <a href="#/compose">composer</a> → <em>Use my own Spotify app</em> → paste the Client ID → <strong>Save</strong> → <strong>Log in with Spotify</strong>.</li>
    </ol>
    <p>Spotify apps start on the Personal tier: the owner plus up to five people added under <strong>User Management</strong> can use it. If Spotify says &ldquo;client_id: Invalid&rdquo;, the pasted ID is wrong or the app was deleted.</p>

    <h2>Share it on Facebook</h2>
    <p>A ready-made post. Copy it and paste it into Facebook, or share the site link directly:</p>
    <blockquote class="tutorial-caption" id="fb-caption">${esc(fbCaption)}</blockquote>
    <p class="tutorial-actions">
      <button type="button" class="btn btn--small btn--ghost" data-copy-target="#fb-caption">Copy the post</button>
      <a class="btn btn--small" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(site)}" target="_blank" rel="noopener noreferrer">Share on Facebook ↗</a>
    </p>
  </div>`;
}

function aboutView() {
  return `
  <section class="page-head">
    <p class="eyebrow">about</p>
    <h1>A tiny post office for feelings</h1>
    <p class="page-sub">Built for the moment a song says it better than you can.</p>
  </section>

  <div class="prose">
    <p>TuneLetter is a small, quiet website with one job: help you send a song to someone with a few words attached. No feed, no likes, no profile. You pick a track, write the note, and hand over a link.</p>

    <h2>How the links work</h2>
    <p>When you finish a letter, TuneLetter saves it in the cloud and hands you a short link like <code>tuneletter.netlify.app/#/letter?id=…</code>. Anyone with that link can open the letter on any device, and it stays live for <strong>30 days</strong>, then it is deleted automatically. No account needed. If the cloud cannot be reached (say, you opened the page straight from a file), the letter is folded into the link itself instead so it still works.</p>

    <h2>What is stored where</h2>
    <p>Drafts and your list of sent letters live only in your browser's local storage, and you can delete them any time from <a href="#/history">Your letters</a>. Letters you send sit on our cloud shelf (Netlify Blobs) for 30 days and then disappear. Keep in mind that anyone who has a letter's link can read it, so treat it like a postcard, not a vault.</p>

    <h2>The world browser</h2>
    <p>Saved letters also show up in the <a href="#/world">World browser</a> for their 30 days, where anyone can read them and search them by the name they were written for. If you would rather keep a letter out of it, tick <em>Keep it out of the World browser</em> before sending: it then opens only for people who have the link.</p>

    <h2>About the songs</h2>
    <p>The shelf comes pre-paired with YouTube players, so you can pick a song and send it without hunting for a link. Song titles and artists belong to the people who made them, and TuneLetter does not host any music: the players belong to YouTube and Spotify, and only load after you press play. Prefer a different version? Type any song and paste a YouTube or Spotify link instead.</p>

    <h2>Make it yours</h2>
    <p>TuneLetter is a small static site plus one tiny cloud function. Change the colors, edit the song shelf, or rename it. The whole thing is meant to feel like a note passed in class.</p>
  </div>`;
}

function notFoundView() {
  return `
  <section class="empty-state">
    <span class="empty-state__art" aria-hidden="true">🎧</span>
    <h1>This track skipped.</h1>
    <p>The page you wanted is not here. Maybe it was a mixtape that got re-shelved.</p>
    <a class="btn btn--primary" href="#/">Back to the start</a>
  </section>`;
}

/* --------------------------- routing ---------------------------- */

const ROUTES = {
  '/': homeView,
  '/compose': composeView,
  '/letter': letterView,
  '/browse': browseView,
  '/spotify': spotifyView,
  '/world': worldView,
  '/history': historyView,
  '/about': aboutView,
  '/tutorial': tutorialView
};

const TITLES = {
  '/': 'TuneLetter · send a song, say what you feel',
  '/compose': 'Write a song letter · TuneLetter',
  '/letter': 'A song letter · TuneLetter',
  '/browse': 'The song shelf · TuneLetter',
  '/spotify': 'Spotify music · TuneLetter',
  '/world': 'Letters from everywhere · TuneLetter',
  '/history': 'Your letters · TuneLetter',
  '/about': 'About · TuneLetter',
  '/tutorial': 'Tutorials · TuneLetter'
};

function parseRoute() {
  // Clean letter links like /letter/abc123 (nothing after a # that apps love to strip).
  if (!location.hash) {
    const match = location.pathname.match(/^\/letter\/([A-Za-z0-9_-]{4,40})\/?$/);
    if (match) return { path: '/letter', params: new URLSearchParams({ id: match[1] }) };
  }
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, query] = raw.split('?');
  return { path: path || '/', params: new URLSearchParams(query || '') };
}

function render() {
  const { path, params } = parseRoute();
  const view = ROUTES[path] || notFoundView;

  const viewEl = $('#view');
  viewEl.innerHTML = view(params);

  $$('.nav a').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.nav === path);
  });

  document.title = TITLES[path] || 'TuneLetter';
  window.scrollTo(0, 0);

  if (path === '/compose') wireCompose(params);
  if (path === '/letter') wireLetter(params);
  if (path === '/spotify') wireSpotifyView();
  if (path === '/world') wireWorld();
}

/* ----------------------------- init ----------------------------- */

function init() {
  const header = $('#site-header');
  const yearEl = $('#year');

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  window.addEventListener('hashchange', render);
  window.addEventListener('popstate', render);

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  document.addEventListener('click', async (event) => {
    const preview = event.target.closest('[data-preview]');
    if (preview) {
      const card = preview.closest('.song-card');
      const slot = card && card.querySelector('.song-card__player');
      if (!slot) return;
      if (!slot.hidden) {
        slot.hidden = true;
        slot.innerHTML = '';
        preview.textContent = '▶ Preview';
        return;
      }
      slot.hidden = false;
      slot.innerHTML = `<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(preview.dataset.preview)}?autoplay=1&rel=0" title="Song preview" allow="autoplay; encrypted-media; picture-in-picture; clipboard-write" allowfullscreen></iframe></div>`;
      preview.textContent = 'Hide preview';
      return;
    }

    const spPreview = event.target.closest('[data-sp-preview]');
    if (spPreview) {
      if (!loadSpotifyTokens()) {
        toast('Log in with Spotify in the composer first.');
        return;
      }
      const card = spPreview.closest('.song-card');
      const slot = card && card.querySelector('.song-card__player');
      if (!slot) return;
      if (!slot.hidden) {
        slot.hidden = true;
        slot.innerHTML = '';
        spPreview.textContent = '♫ Spotify';
        return;
      }
      spPreview.disabled = true;
      try {
        const track = await spotifySearchTrack(spPreview.dataset.spPreview, spPreview.dataset.spArtist);
        if (!track) {
          toast('Could not find that one on Spotify.');
          return;
        }
        slot.hidden = false;
        slot.innerHTML = spotifyPlayerHTML(track.id);
        spPreview.textContent = '✕ Hide';
      } catch (_) {
        toast('Spotify search failed. Try logging in again.');
      } finally {
        spPreview.disabled = false;
      }
      return;
    }

    const play = event.target.closest('.track__play');
    if (play) {
      playTrack(play);
      return;
    }

    const copy = event.target.closest('#copy-link');
    if (copy) {
      const ok = await copyText(location.href);
      toast(ok ? 'Letter link copied' : 'Copy failed — select the address bar instead');
      if (ok) {
        const label = copy.textContent;
        copy.textContent = 'Copied!';
        setTimeout(() => { copy.textContent = label; }, 1600);
      }
      return;
    }

    const copyTarget = event.target.closest('[data-copy-target]');
    if (copyTarget) {
      const source = $(copyTarget.dataset.copyTarget);
      const ok = await copyText(source ? source.textContent.trim() : '');
      toast(ok ? 'Copied' : 'Copy failed');
      return;
    }

    const del = event.target.closest('[data-delete]');
    if (del) {
      deleteFromHistory(del.dataset.delete);
      render();
      return;
    }

    const clear = event.target.closest('#clear-history');
    if (clear) {
      if (window.confirm('Clear every saved letter?')) {
        saveHistory([]);
        render();
      }
    }
  });

  handleSpotifyRedirect().catch(() => {}).finally(render);
}

init();
