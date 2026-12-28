
const links = [
  { href: '#/', label: 'Home' },
  { href: '#/about', label: 'About KHF' },
  { href: '#/competitions', label: 'Competitions' },
  { href: '#/fixtures', label: 'Fixtures & Results' },
  { href: '#/standings', label: 'Standings' },
  { href: '#/news', label: 'News' },
  { href: '#/national-teams', label: 'National Teams' },
  { href: '#/clubs', label: 'Clubs' },
  { href: '#/statistics', label: 'Statistics' },
  { href: '#/gallery', label: 'Gallery' },
  { href: '#/development', label: 'Development' },
  { href: '#/resources', label: 'Resources' },
  { href: '#/partners', label: 'Partners' },
  { href: '#/contact', label: 'Contact' },
  { href: '#/technical', label: 'Technical' },
];

export function header(activePath) {
  return `
  <div class="bg-khf-black text-slate-300 text-xs py-1.5">
    <div class="container-x flex justify-between items-center">
      <span>🇰🇪 Official Website of the Kenya Handball Federation</span>
      <div class="flex gap-2">
        <a href="#" class="border border-slate-700 rounded px-1.5 hover:bg-khf-red hover:border-khf-red hover:text-white">FB</a>
        <a href="#" class="border border-slate-700 rounded px-1.5 hover:bg-khf-red hover:border-khf-red hover:text-white">IG</a>
        <a href="#" class="border border-slate-700 rounded px-1.5 hover:bg-khf-red hover:border-khf-red hover:text-white">YT</a>
        <a href="#" class="border border-slate-700 rounded px-1.5 hover:bg-khf-red hover:border-khf-red hover:text-white">TT</a>
      </div>
    </div>
  </div>

  <header class="sticky top-0 z-40 bg-khf-black/95 backdrop-blur border-b-2 border-khf-red">

    <div class="container-x max-w-none w-[96%] flex items-center justify-between gap-4 py-3 flex-nowrap">

      <!-- LOGO: FAR LEFT -->
      <a href="#/" class="flex items-center gap-2.5 shrink-0">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL5MMx4mFSH-86-XpVUBpgGr3f7yhkn-wShhgewEe5Tw&s=10"
          alt="Kenya Handball Federation"
          class="w-11 h-11 rounded-full object-contain bg-white p-0.5 border-2 border-white shrink-0"
        />
        <div class="leading-tight">
          <strong class="block text-white font-head text-lg tracking-wide">
            Kenya Handball
          </strong>
          <span class="block text-khf-red text-[10px] font-semibold tracking-[2px] uppercase">
            Federation
          </span>
        </div>
      </a>

      <!-- MOBILE MENU BUTTON -->
      <button
        id="navToggle"
        aria-label="Toggle menu"
        aria-expanded="false"
        class="lg:hidden flex flex-col gap-1 p-2 shrink-0"
      >
        <span class="w-6 h-0.5 bg-white rounded"></span>
        <span class="w-6 h-0.5 bg-white rounded"></span>
        <span class="w-6 h-0.5 bg-white rounded"></span>
      </button>

      <!-- NAVIGATION: FAR RIGHT -->
      <nav
        id="mainNav"
        class="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:flex-nowrap lg:overflow-x-auto gap-0.5 w-full lg:w-auto order-3 lg:order-2"
      >
        ${links.map(l => {
          const clean = l.href.replace('#/', '').replace('#', '');
          const active = (activePath || '') === clean;

          return `
            <a
              href="${l.href}"
              class="block text-[12px] font-semibold px-2 py-2 rounded whitespace-nowrap ${
                active
                  ? 'text-white bg-white/10'
                  : 'text-slate-200 hover:bg-white/10 hover:text-white'
              }"
            >
              ${l.label}
            </a>
          `;
        }).join('')}
      </nav>

    </div>
  </header>`;
}
