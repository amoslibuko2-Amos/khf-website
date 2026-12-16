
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
    <div class="container-x max-w-3xl mx-auto">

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
