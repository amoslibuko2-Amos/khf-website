import { news, fixtures, standings } from '../data.js';

export default function home() {
  const upcoming = fixtures.filter(f => f.status === 'Scheduled').slice(0, 3);
  const results = fixtures.filter(f => f.status === 'Completed').slice(0, 3);
  const top5 = standings['premier-men'];

  return `
  <!-- HERO -->
  <section class="relative min-h-[85vh] flex items-center overflow-hidden">
    <div class="absolute inset-0">
      <div class="hero-slide absolute inset-0 bg-cover bg-center opacity-100 transition-opacity duration-1000" style="background-image:url('https://cdn3.mozzartsport.co.ke/upload/825x464/News/Image/2023_06/1687339475158_1684587803972_20220731110530_AO7I0893.jpg')"></div>
      <div class="hero-slide absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-1000" style="background-image:url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2ax3fkQN9BjA0afYZTfOa6ovle7NfAyT22h3CxDo5ASk5jXtpeXB0E8Y&s=10')"></div>
      <div class="hero-slide absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-1000" style="background-image:url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6WZdEMpj4YnllJbLLq0f0ynlUH-dgEzARWR-U97asyg&s=10')"></div>
    </div>
    <div class="absolute inset-0 bg-gradient-to-r from-khf-black/95 via-khf-black/65 to-khf-black/20"></div>
    <div class="relative container-x text-white py-16 max-w-3xl">
      <p class="text-khf-gold font-bold uppercase tracking-[3px] text-xs mb-4">Kenya Handball Federation</p>
      <h1 class="font-head text-5xl md:text-7xl uppercase leading-none mb-5">Passion. Performance. Pride.</h1>
      <p class="text-lg text-slate-300 max-w-xl mb-8">The official digital home of handball in Kenya — competitions, national teams, clubs, players and development.</p>
      <div class="flex flex-wrap gap-3">
        <a href="#/fixtures" class="btn-ghost">📅 Fixtures</a>
        <a href="#/fixtures" class="btn-ghost">🏆 Results</a>
        <a href="#/standings" class="btn-ghost">📊 Standings</a>
      </div>
    </div>
  </section>

