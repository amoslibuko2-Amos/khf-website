
import { SITE_URL } from '../config.js';

export default function contact() {
  return `
  <section class="page-hero">
    <div class="relative container-x">
      <h1 class="font-head text-4xl md:text-6xl uppercase">Contact Us</h1>
      <p class="text-slate-300 mt-2">
        Get in touch with the Kenya Handball Federation.
      </p>
    </div>
  </section>

  <section class="py-16 bg-slate-50">
    <div class="container-x grid gap-8 md:grid-cols-2 items-start">

      <!-- Secretariat Information -->
      <div class="panel p-8">
        <h3 class="font-head text-2xl uppercase mb-6">
          Secretariat
        </h3>

        <div class="space-y-5 text-slate-600">

          <p class="flex items-center gap-3">
            <span>📍</span>
            <span>KHF Secretariat, Nairobi, Kenya</span>
          </p>

          <p class="flex items-center gap-3">
            <span>🇰🇪</span>
            <a href="mailto:info@kenyahandball.or.ke"
               class="hover:text-khf-red">
              info@kenyahandball.or.ke
            </a>
          </p>

          <p class="flex items-center gap-3">
            <span>📞</span>
            <a href="tel:+254700000000"
               class="hover:text-khf-red">
              +254 700 000 000
            </a>
          </p>

          <p class="flex items-center gap-3">
            <span>🌐</span>
            <a href="${SITE_URL}"
               target="_blank"
               rel="noopener noreferrer"
               class="text-khf-red hover:underline break-all">
              ${SITE_URL}
            </a>
          </p>

        </div>
      </div>

      <!-- Contact Form -->
      <form class="panel p-8 space-y-4"
        onsubmit="event.preventDefault(); this.reset(); alert('Message sent! (demo)');">

        <h3 class="font-head text-2xl uppercase mb-4">
          Send Us a Message
        </h3>

        <input
          type="text"
          required
          placeholder="Your name"
          class="w-full border border-slate-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-khf-red"
        />

        <input
          type="email"
          required
          placeholder="Your email"
          class="w-full border border-slate-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-khf-red"
        />

        <input
          type="text"
          required
          placeholder="Subject"
          class="w-full border border-slate-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-khf-red"
        />

        <textarea
          required
          rows="6"
          placeholder="Message"
          class="w-full border border-slate-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-khf-red resize-y"
        ></textarea>

        <button
          type="submit"
          class="btn-primary w-full justify-center py-4 rounded-full">
          Send Message
        </button>

      </form>

    </div>
  </section>`;
}
