/*import { API_URL, IS_DEV } from './config.js';
import {
  competitions as mockCompetitions,
  clubs as mockClubs,
  fixtures as mockFixtures,
  news as mockNews,
  players as mockPlayers,
  standings as mockStandings,
  nationalTeams as mockNationalTeams,
  partners as mockPartners,
  gallery as mockGallery,
} from './data.js';

async function get(path) {
  const url = `${API_URL}${path}`;
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${url}`);
  return res.json();
}

// ─── Public API with graceful fallback ───────────────────
async function safeFetch(path, fallback) {
  try {
    return await get(path);
  } catch (err) {
    if (IS_DEV) {
      console.warn(`[KHF] API unreachable at ${API_URL}${path} — using mock data.`, err.message);
    }
    return fallback;
  }
}

export const api = {
  competitions: () => safeFetch('/competitions', mockCompetitions),
  clubs:        () => safeFetch('/clubs', mockClubs),
  fixtures:     () => safeFetch('/fixtures', mockFixtures),
  news:         () => safeFetch('/news', mockNews),
  players:      () => safeFetch('/players', mockPlayers),
  nationalTeams:() => safeFetch('/national-teams', mockNationalTeams),
  partners:     () => safeFetch('/partners', mockPartners),
  gallery:      () => safeFetch('/gallery', mockGallery),
  standings: (slug) => safeFetch(`/standings/${slug}`, mockStandings[slug] || []),
};*/
/**
 * src/api.js — the site's data layer (PHP + MySQL version)
 * ----------------------------------------------------------------------------
 * The pages call  api.fixtures(), api.news(), api.standings('premier-men')...
 * Before: this file called REST URLs that do not exist, then fell back to the
 *         hard-coded src/data.js (so the site always showed the old content).
 * Now:    every call goes to  api/data.php  on your hosting (one request per
 *         page visit, cached a few seconds), so anything changed in the admin
 *         panel shows up on the site.
 *
 * No page needs changing — the functions and the shapes they return are
 * exactly the same as the old mock data.
 * ----------------------------------------------------------------------------
 */

import { loadData } from './lib/db.js';

/* loadData() fetches api/data.php once and remembers it for ~20 s, so calling
   api.fixtures() + api.competitions() + api.news() on one page = one request. */

export const api = {
  competitions:  async () => (await loadData()).competitions,
  clubs:         async () => (await loadData()).clubs,
  fixtures:      async () => (await loadData()).fixtures,
  news:          async () => (await loadData()).news,
  players:       async () => (await loadData()).players,
  nationalTeams: async () => (await loadData()).nationalTeams,
  partners:      async () => (await loadData()).partners,

  /* flat list of photo URLs — same as the old data.js `gallery` export */
  gallery:       async () => (await loadData()).gallery,

  /* full albums (cover + photos[]) — same as data.js `galleryAlbums`, for any
     page that wants the album view */
  galleryAlbums: async () => (await loadData()).galleryAlbums,

  /* one competition's table, already sorted with positions 1..n */
  standings:     async (slug) => (await loadData()).getStandings(slug),
};

/* Note: there is deliberately NO fallback to src/data.js any more.
   If api/data.php cannot be reached, the page shows the site's normal error
   message instead of old hard-coded content — that way you always see whether
   what is on screen really comes from the database. */
