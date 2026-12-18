// Spotify catalog proxy for TuneLetter.
// Uses the Client Credentials flow so visitors can search Spotify without logging in.
// The client secret lives only in Netlify environment variables.

const API = 'https://api.spotify.com/v1';
const TOKEN_URL = 'https://accounts.spotify.com/api/token';

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    }
  });

let cached = { token: null, expiresAt: 0 };

async function accessToken() {
  if (cached.token && Date.now() < cached.expiresAt - 60_000) return cached.token;

  const id = process.env.SPOTIFY_CLIENT_ID;
  const secret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!id || !secret) {
    const error = new Error('Spotify is not configured');
    error.status = 503;
    throw error;
  }

  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });
  if (!res.ok) {
    const error = new Error(`Spotify login failed (${res.status})`);
    error.status = res.status === 429 ? 429 : 502;
    throw error;
  }

  const data = await res.json();
  cached = { token: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 };
  return cached.token;
}

async function api(path) {
  const token = await accessToken();
  const res = await fetch(API + path, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) {
    const error = new Error(`Spotify API error ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

const cleanTrack = (track) =>
  track && track.id
    ? {
        id: track.id,
        name: track.name,
        artists: (track.artists || []).map((artist) => ({ name: artist.name }))
      }
    : null;

export default async (req) => {
  try {
    const params = new URL(req.url).searchParams;
    const query = (params.get('q') || '').trim().slice(0, 120);
    const playlist = (params.get('playlist') || '').trim();

    if (playlist) {
      if (!/^[A-Za-z0-9]{22}$/.test(playlist)) return json(400, { error: 'invalid_playlist' });
      let data;
      try {
        data = await api(`/playlists/${playlist}/tracks?limit=40&fields=${encodeURIComponent('items(track(id,name,artists(name)))')}`);
      } catch (error) {
        if (![403, 404].includes(error.status)) throw error;
        data = await api(`/playlists/${playlist}/items?limit=40&fields=${encodeURIComponent('items(track(id,name,artists(name)))')}`);
      }
      const tracks = ((data.items || []).map((item) => cleanTrack(item && item.track))).filter(Boolean);
      return json(200, { tracks });
    }

    if (query) {
      const data = await api(`/search?type=track&limit=10&q=${encodeURIComponent(query)}`);
      const tracks = (((data.tracks || {}).items) || []).map(cleanTrack).filter(Boolean);
      return json(200, { tracks });
    }

    return json(400, { error: 'missing_query' });
  } catch (error) {
    const status = error.status || 500;
    return json(status, { error: status === 503 ? 'not_configured' : 'spotify_error' });
  }
};

export const config = { path: '/api/spotify' };
