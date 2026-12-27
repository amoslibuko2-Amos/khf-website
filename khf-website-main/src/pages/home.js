export default function home() {
  return `
  <!-- HERO -->
  <section class="relative min-h-[85vh] flex items-center overflow-hidden">
    <div class="absolute inset-0">
      <div class="hero-slide absolute inset-0 bg-cover bg-center opacity-100 transition-opacity duration-1000" style="background-image:url('https://cdn3.mozzartsport.co.ke/upload/825x464/News/Image/2023_06/1687339475158_1684587803972_20220731110530_AO7I0893.jpg')"></div>

      <div class="hero-slide absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-1000" style="background-image:url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2ax3fkQN9BjA0afYZTfOa6ovle7NfAyT22h3CxDo5ASk5jXtpeXB0E8Y&s=10')"></div>

      <div class="hero-slide absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-1000" style="background-image:url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6WZdEMpj4YnllJbLLq0f0ynlUH-dgEzARWR-U97asyg&s=10')"></div>
    </div>

    <div class="absolute inset-0 bg-gradient-to-r from-khf-black/95 via-khf-black/65 to-khf-black/20"></div>

    <div class="relative container-x text-white py-16">
      <!-- KENYA HANDBALL FEDERATION — bigger, and the gold line stretches it across to the right -->
      <div class="flex items-center gap-3 md:gap-5 mb-5">
        <p class="text-khf-gold font-extrabold uppercase tracking-[2px] sm:tracking-[5px] md:tracking-[7px] text-sm sm:text-xl md:text-2xl lg:text-3xl leading-tight sm:whitespace-nowrap">
          Kenya Handball Federation
        </p>
        <span aria-hidden="true" class="hidden md:block h-[2px] flex-1 rounded-full bg-khf-gold/50"></span>
      </div>

      <h1 class="font-head text-6xl md:text-7xl lg:text-8xl uppercase leading-[0.95] mb-5">
        Passion. Performance. Pride.
      </h1>

      <p class="text-lg text-slate-300 max-w-xl mb-8">
        The official digital home of handball in Kenya — competitions, national teams, clubs, players and development.
      </p>

      <div class="flex flex-wrap gap-3">
        <a href="#/fixtures" class="btn-ghost">📅 Fixtures</a>
        <a href="#/fixtures" class="btn-ghost">🏆 Results</a>
        <a href="#/standings" class="btn-ghost">📊 Standings</a>
      </div>
    </div>
  </section>
  `;
}
