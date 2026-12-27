import { getClub, getCompetition } from '../data.js';

/* ==========================================================================
 * TOP SCORERS — SEPARATED BY COMPETITION
 * --------------------------------------------------------------------------
 * Your site has three competitions (slugs from data.js):
 *
 *   'premier-men'   → Premier League Men
 *   'premier-women' → Premier League Women
 *   'national-men'  → National League Men
 *
 * Every competition has its OWN top-scorers table (its own overall ranking).
 * Players from different competitions are NEVER mixed in one table — a
 * Premier League Men player is only ranked against other Premier League Men
 * players, and so on.
 *
 * Every scorer is written ONCE, inside their competition list in
 * `scorersByComp` below. From that single place the page builds:
 *
 *   · one TOP SCORERS table per competition
 *   · the BEST GOALKEEPERS table
 *
 * HOW TO ADD A PLAYER
 *   Put the line under the right competition:
 *     { name: 'Full Name', club: 'club-slug', position: 'Left Back', goals: 12 }
 *
 *   · `club` is the club slug from data.js (e.g. 'ncpb-men', 'ku-ladies')
 *   · National League clubs are not in the clubs list yet, so those lines
 *     also carry `team: 'KCB'` — that label is shown when the slug cannot
 *     be found in data.js
 *   · tables sort themselves by goals — write the lines in any order
 *
 * ⚠ NOTE: names and figures below are placeholder examples — replace them
 *   with the real KHF figures whenever you have them.
 * ========================================================================== */
const scorersByComp = {

  /* ------------------------- Premier League Men ------------------------- */
  'premier-men': [
    { name: 'Amos Okwako',        club: 'Daystar-men', position: 'Left Back',   goals: 87 },
    { name: 'Mwathi Andrew Kibe', club: 'gsu-men',     position: 'Right Back',  goals: 79 },
    { name: 'Andrew Makwa',       club: 'ulinzi-men',  position: 'Centre Back', goals: 68 },
    { name: 'Peter Mwangi',       club: 'ncpb-men',    position: 'Left Wing',   goals: 62 },
    { name: 'Brian Odhiambo',     club: 'equity-men',  position: 'Pivot',       goals: 57 },
  ],

  /* ------------------------ Premier League Women ------------------------ */
  'premier-women': [
    { name: 'Faith Wanjiku',  club: 'ncpb-women',    position: 'Left Back',   goals: 81 },
    { name: 'Mercy Achieng',  club: 'daystar-women', position: 'Centre Back', goals: 74 },
    { name: 'Diana Nafula',   club: 'nairobi-water', position: 'Right Wing',  goals: 66 },
    { name: 'Sharon Chebet',  club: 'ku-ladies',     position: 'Pivot',       goals: 58 },
    { name: 'Lilian Muthoni', club: 'kisiwa-women',  position: 'Left Wing',   goals: 51 },
  ],

  /* ------------------------- National League Men ------------------------- */
  'national-men': [
    { name: 'Kevin Omondi',  club: 'KCB-men',             team: 'KCB',              position: 'Centre Back', goals: 78 },
    { name: 'Samuel Kiprop', club: 'TAO-men',             team: 'TAO',              position: 'Left Back',   goals: 72 },
    { name: 'Joseph Wekesa', club: 'DESERT-SCORPION-men', team: 'Desert Scorpions', position: 'Right Wing',  goals: 64 },
    { name: 'Brian Ochieng', club: 'BOOMERANG-men',       team: 'Boomerang',        position: 'Pivot',       goals: 59 },
    { name: 'Eric Njoroge',  club: 'KAHAWA-men',          team: 'Kahawa',           position: 'Left Wing',   goals: 53 },
  ],
};

/* The order the competition tables appear on the page */
const competitionOrder = ['premier-men', 'premier-women', 'national-men'];

/* ------------------------------ Helpers -------------------------------- */

const byGoals = (a, b) => b.goals - a.goals;

/* Competition slug → its name from data.js (e.g. 'Premier League Men').
   If the slug is unknown, the slug itself is shown. */
const compName = (slug) => getCompetition(slug)?.name ?? slug;

/* Club slug → short club name (e.g. 'gsu-men' → 'GSU').
   When the slug is not in the clubs list (National League), the player's own
   `team` label is used; if that is missing too, the slug itself is shown. */
const clubName = (p) => getClub(p.club)?.short ?? p.team ?? p.club;

/* Escapes text before it goes into HTML, so a name with & or < cannot break
   the page. */
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ------------------------- The per-competition lists ------------------- */

/* Each competition's top scorers, sorted by goals (highest first).
   Each competition is its own list — nothing is merged between competitions. */
const sortedByComp = Object.fromEntries(
  competitionOrder.map((slug) => [
    slug,
    [...(scorersByComp[slug] ?? [])].sort(byGoals),
  ])
);

/* BEST GOALKEEPERS */
const keepers = [
  { name: 'Collins Simiyu', club: 'ncpb-men',   position: 'Goalkeeper', savePct: 42 },
  { name: 'Brandon Barasa', club: 'kisiwa-men', position: 'Goalkeeper', savePct: 39 },
];

const bySaves = (a, b) => b.savePct - a.savePct;
const topKeepers = [...keepers].sort(bySaves);

/* ----------------------------- Table builders -------------------------- */

/* Builds a top-scorers table from a list of players.
   Each competition has its own table, so no competition badge is needed. */
function scorersTable(rows) {
  if (!rows.length) {
    return `<p class="text-sm text-slate-500 py-6 text-center">No scorer figures recorded yet.</p>`;
  }

  return `
        <div class="table-scroll">
          <table class="w-full table-mini">
            <thead>
              <tr>
                <th>#</th>
                <th>Player</th>
                <th>Club</th>
                <th>Goals</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (p, i) => `
              <tr>
                <td class="font-bold">${i + 1}</td>
                <td class="font-medium">${esc(p.name)}</td>
                <td class="text-slate-500">${esc(clubName(p))}</td>
                <td class="font-bold">${p.goals}</td>
              </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>`;
}

/* Builds the goalkeepers table (same shape, but shows save percentage). */
function keepersTable(rows) {
  if (!rows.length) {
    return `<p class="text-sm text-slate-500 py-6 text-center">No goalkeeper figures recorded yet.</p>`;
  }

  return `
        <div class="table-scroll">
          <table class="w-full table-mini">
            <thead>
              <tr><th>#</th><th>Player</th><th>Club</th><th>Save %</th></tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (p, i) => `
              <tr>
                <td class="font-bold">${i + 1}</td>
                <td class="font-medium">${esc(p.name)}</td>
                <td class="text-slate-500">${esc(clubName(p))}</td>
                <td class="font-bold">${p.savePct}%</td>
              </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>`;
}

/* ----------------------------------------------------------------------- */

export default function statistics() {
  /* One panel per competition — each with its own overall top-scorers table */
  const competitionPanels = competitionOrder
    .map(
      (slug) => `
          <div class="panel">
            <h3 class="font-head text-xl font-bold uppercase tracking-wide text-[#64133f] mb-1">
              ${esc(compName(slug))}
            </h3>
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">
              Overall top scorers
            </p>
            ${scorersTable(sortedByComp[slug])}
          </div>`
    )
    .join('');

  return `
  <section class="page-hero">
    <div class="relative container-x">
      <h1 class="font-head text-4xl md:text-6xl uppercase">Statistics</h1>
      <p class="text-slate-300 mt-2">Top scorers, goalkeepers and player leaderboards.</p>
    </div>
  </section>

  <section class="py-16">
    <div class="container-x space-y-10">

      <!-- ===== TOP SCORERS — ONE TABLE PER COMPETITION ===== -->
      <div>
        <h2 class="section-title mb-5">Top Scorers — Overall</h2>
        <p class="text-sm text-slate-500 mb-5">
          Each competition has its own table — players are only ranked against
          players in the same competition.
        </p>

        <div class="grid gap-6 lg:grid-cols-3">
${competitionPanels}
        </div>
      </div>

      <!-- ===== GOALKEEPERS ===== -->
      <div class="panel">
        <h2 class="section-title mb-4">Best Goalkeepers</h2>
        ${keepersTable(topKeepers)}
      </div>

    </div>
  </section>`;
}
