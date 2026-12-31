/**
 * src/lib/db.js — the site's data layer (PHP + MySQL version)
 * ----------------------------------------------------------------------------
 * Replaces the Supabase version. It calls  api/data.php  (which you upload
 * next to index.html on cPanel) and hands the pages exactly the same shapes
 * the old src/data.js exported, so page code does not change.
 *
 * USE IT LIKE THIS (every page):
 *
 *   import { loadData } from '../lib/db.js';
 *
 *   export default async function home() {
 *     const { news, fixtures, clubs } = await loadData();
 *     ... build the HTML exactly as before ...
 *   }
 *
 * loadData() returns:
 *   competitions, clubs, fixtures, news, players, standings, nationalTeams,
 *   partners, galleryAlbums, gallery
 * plus the same helpers:
 *   getClub(slug), getCompetition(slug), getClubsByLeague(slug),
 *   getStandings(slug), getFixturesByComp(slug)
 * ----------------------------------------------------------------------------
 */

/* Where the PHP file lives. document.baseURI keeps this working even when the
   site is in a subfolder (https://yoursite.com/khf/ → https://yoursite.com/khf/api/data.php) */












/*
const API_URL = new URL('api/data.php', document.baseURI).href;

/* Short in-memory cache so one page visit = one request, not ten.
   An edit in the admin panel shows up within CACHE_MS (20 s), or on the next page load. */
/*const CACHE_MS = 20_000;
let cache = null;
let cachedAt = 0;

async function fetchData() {
  if (cache && Date.now() - cachedAt < CACHE_MS) return cache;

  const res = await fetch(API_URL, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`The website data could not be loaded (HTTP ${res.status}).`);

  const data = await res.json();
  if (!data || data.error) {
    throw new Error(typeof data?.error === 'string' ? data.error : 'The website data could not be loaded.');
  }

  cache = data;
  cachedAt = Date.now();
  return data;
}

/* Forget the cached copy — call after saving something in the admin panel
   (not needed for the PHP admin pages, they are separate browser pages). */
/*export function clearDataCache() {
  cache = null;
  cachedAt = 0;
}

/* ------------------------------------------------------------ loadData ---- */

/*export async function loadData() {
  const d = await fetchData();

  const competitions = d.competitions ?? [];
  const clubs = d.clubs ?? [];
  const fixtures = d.fixtures ?? [];
  const news = d.news ?? [];
  const players = d.players ?? [];
  const standings = d.standings ?? {};
  const nationalTeams = d.nationalTeams ?? [];
  const partners = d.partners ?? [];
  const galleryAlbums = d.galleryAlbums ?? [];
  const gallery = galleryAlbums.flatMap((a) => a.photos ?? []);

  /* helpers — same names and behaviour as in the old data.js */
 /* const clubBySlug = Object.fromEntries(clubs.map((c) => [c.slug, c]));
  const competitionBySlug = Object.fromEntries(competitions.map((c) => [c.slug, c]));

  const getClub = (slug) => clubBySlug[slug] ?? null;
  const getCompetition = (slug) => competitionBySlug[slug] ?? null;
  const getClubsByLeague = (slug) => clubs.filter((c) => c.league === slug);

  const compareRows = (a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf;
  const getStandings = (slug) =>
    [...(standings[slug] ?? [])]
      .sort(compareRows)
      .map((row, i) => ({ ...row, pos: i + 1 }));

  const getFixturesByComp = (slug) => fixtures.filter((f) => f.comp === slug);

  return {
    competitions, clubs, fixtures, news, players, standings,
    nationalTeams, partners, galleryAlbums, gallery,
    getClub, getCompetition, getClubsByLeague, getStandings, getFixturesByComp,
  };
}
*/
