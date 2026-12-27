import { galleryAlbums } from '../data.js';

/* ==========================================================================
 * GALLERY — ONE ALBUM PER EVENT
 * --------------------------------------------------------------------------
 * Every album in `galleryAlbums` (data.js) is ONE event:
 *
 *   { id: 'gsu-vs-thika', title: 'GSU vs Thika', date: '', venue: '',
 *     photos: ['https://...jpg', 'https://...jpg'] }
 *
 * How it works
 *   · Each album is a <details> block — the browser opens and closes it on
 *     tap by itself, so no JavaScript is needed.
 *   · Closed, an album shows its cover photo (the FIRST photo), the event
 *     name, the date/venue if filled in, and how many photos it holds.
 *   · Open, the album spreads across the full row and shows every photo in
 *     a grid. Tapping a photo opens it full size in a new tab.
 * ========================================================================== */

/* Escapes text before it goes into HTML, so a title with & or < cannot break
   the page. */
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Builds ONE album card (cover + title + photo count, and the photo grid that
   appears when the album is opened). */
function albumCard(album) {
  const photos = (album.photos ?? []).filter(Boolean);
  const cover = album.cover || photos[0] || '';
  const meta = [album.date, album.venue].filter(Boolean).join(' · ');
  const count = `${photos.length} photo${photos.length === 1 ? '' : 's'}`;

  return `
    <details class="album">
      <summary class="album-summary">
        <span class="album-cover">
          ${
            cover
              ? `<img src="${esc(cover)}" alt="${esc(album.title)}" loading="lazy" />`
              : `<span class="album-empty">No photo yet</span>`
          }
          <span class="album-count">${count}</span>
        </span>
        <span class="album-title">${esc(album.title)}</span>
        ${meta ? `<span class="album-meta">${esc(meta)}</span>` : ''}
      </summary>

      <div class="album-photos">
        ${photos
          .map(
            (src) => `
        <a href="${esc(src)}" target="_blank" rel="noopener">
          <img src="${esc(src)}" alt="${esc(album.title)} photo" loading="lazy" />
        </a>`
          )
          .join('')}
      </div>
    </details>`;
}

export default function galleryPage() {
  const albums = galleryAlbums ?? [];
  const totalPhotos = albums.reduce((sum, a) => sum + (a.photos?.length ?? 0), 0);

  return `
  <section class="page-hero">
    <div class="relative container-x">
      <h1 class="font-head text-4xl md:text-6xl uppercase">Gallery</h1>
      <p class="text-slate-300 mt-2">Photos and videos from KHF events.</p>
      <p class="text-slate-300 mt-1 text-sm">
        ${albums.length} album${albums.length === 1 ? '' : 's'} · ${totalPhotos} photo${totalPhotos === 1 ? '' : 's'} — tap an album to open it
      </p>
    </div>
  </section>
  <section class="py-16">
    <div class="container-x grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-start">
      ${albums.map(albumCard).join('')}
    </div>
  </section>`;
}
