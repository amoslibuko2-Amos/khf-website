
export default function technicalPage() {
  const technicalDocuments = [
    {
      title: "Goal Regulations",
      description: "Official handball goal requirements and technical specifications.",
      file: "/documents/technical/goal-rules.pdf",
      category: "Technical",
      date: "4 June 2025"
    },
    {
      title: "Protective Equipment Regulations",
      description: "Official regulations on protective equipment and accessories.",
      file: "/documents/technical/equipment-rules.pdf",
      category: "Equipment",
      date: "1 July 2025"
    }
  ];

  const refereeDocuments = [
    {
      title: "Rules of the Game – Indoor Handball",
      description: "Official indoor handball rules and interpretations.",
      file: "/documents/technical/handball-rules.pdf",
      category: "Rules",
      date: "1 July 2025"
    },
    {
      title: "Electronic Team Time-Out Regulations",
      description: "Official regulations governing electronic team time-outs.",
      file: "/documents/technical/timeout-rules.pdf",
      category: "Regulations",
      date: "1 July 2025"
    },
    {
      title: "Handball Match Sheets",
      description: "Official handball match reporting and score sheets.",
      file: "/documents/technical/match-sheets.pdf",
      category: "Match Documents",
      date: "1 July 2025"
    },
    {
      title: "Video Replay Regulations",
      description: "Official regulations governing video replay during handball matches.",
      file: "/documents/technical/video-replay.pdf",
      category: "Regulations",
      date: "1 July 2025"
    }
  ];

  const documentCard = (doc) => `
    <article class="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-lg transition">
      <div class="flex items-start gap-4">
        <div class="bg-red-50 text-red-700 rounded-lg p-3 shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg"
            width="27" height="27" viewBox="0 0 24 24"
            fill="none" stroke="currentColor"
            stroke-width="1.8" stroke-linecap="round"
            stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <path d="M14 2v6h6"/>
            <path d="M8 13h8M8 17h8"/>
          </svg>
        </div>

        <div class="min-w-0 flex-1">
          <span class="text-xs font-bold uppercase tracking-wider text-khf-red">
            ${doc.category}
          </span>

          <h3 class="font-bold text-lg text-khf-black mt-1 mb-2">
            ${doc.title}
          </h3>

          <p class="text-sm text-slate-600 leading-relaxed mb-3">
            ${doc.description}
          </p>

          <p class="text-xs text-slate-400 mb-4">
            PDF Document · ${doc.date}
          </p>

          <div class="flex flex-wrap gap-3">
            <a href="${doc.file}"
               target="_blank"
               rel="noopener noreferrer"
               class="inline-flex items-center gap-2 bg-khf-red hover:bg-khf-dark text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition">
              View PDF ↗
            </a>

            <a href="${doc.file}"
               download
               class="inline-flex items-center gap-2 border border-slate-300 hover:border-khf-red hover:text-khf-red text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-lg transition">
              Download ↓
            </a>
          </div>
        </div>
      </div>
    </article>
  `;

  return `
    <section class="bg-khf-black text-white border-b-4 border-khf-red">
      <div class="container-x py-12 md:py-16">
        <p class="text-khf-gold text-xs font-semibold uppercase tracking-widest mb-3">
          Kenya Handball Federation
        </p>

        <h1 class="font-head text-4xl md:text-6xl font-bold mb-4">
          Technical & Referees
        </h1>

        <p class="text-slate-300 max-w-2xl leading-relaxed">
          Official technical documents, handball rules, referee regulations
          and resources for technical officials and match delegates.
        </p>

        <div class="flex flex-wrap gap-3 mt-7">
          <a href="#technical-resources"
             class="bg-khf-red hover:bg-khf-dark text-white font-semibold rounded-lg px-5 py-3">
            Browse resources ↓
          </a>

          <a href="#/contact"
             class="border border-slate-600 hover:bg-white/10 text-white font-semibold rounded-lg px-5 py-3">
            Make a technical enquiry
          </a>
        </div>
      </div>
    </section>

    <section id="technical-resources" class="bg-khf-light scroll-mt-24">
      <div class="container-x py-12 md:py-16">

        <div class="max-w-2xl mb-10">
          <p class="text-khf-red text-xs font-bold uppercase tracking-widest mb-2">
            Official document library
          </p>

          <h2 class="font-head text-3xl md:text-4xl font-bold text-khf-black mb-3">
            Technical & Referee Resources
          </h2>

          <p class="text-slate-600 leading-relaxed">
            Access official handball regulations, technical specifications
            and refereeing documents. Documents can be viewed online
            or downloaded for reference.
          </p>
        </div>

        <div class="mb-12">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-1.5 h-9 bg-khf-red rounded"></div>
            <div>
              <h2 class="text-2xl font-bold text-khf-black">
                Technical Resources
              </h2>
              <p class="text-sm text-slate-500">
                Technical standards and equipment regulations
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${technicalDocuments.map(documentCard).join("")}
          </div>
        </div>

        <div class="mb-12">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-1.5 h-9 bg-khf-green rounded"></div>
            <div>
              <h2 class="text-2xl font-bold text-khf-black">
                Referee Resources
              </h2>
              <p class="text-sm text-slate-500">
                Rules, officiating guidance and video replay regulations
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${refereeDocuments.map(documentCard).join("")}
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-xl p-6 md:p-8">
          <h2 class="font-head text-2xl font-bold text-khf-black mb-3">
            Technical Information Centre
          </h2>

          <p class="text-slate-600 leading-relaxed mb-5">
            Referees, table officials and technical delegates can contact
            the Kenya Handball Federation for clarification, training
            opportunities and official technical information.
          </p>

          <a href="#/contact"
             class="inline-block bg-khf-red hover:bg-khf-dark text-white font-semibold rounded-lg px-5 py-3">
            Contact KHF →
          </a>
        </div>

      </div>
    </section>
  `;
}
