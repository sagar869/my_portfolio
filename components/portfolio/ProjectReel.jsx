export default function ProjectReel() {
  return (
    <section id="scene-03-pin"
      className="h-screen pt-14 border-b border-hairline overflow-hidden flex flex-col justify-between bg-pitch relative">

      {/* Top Header Bar */}
      <div className="px-5 sm:px-10 pt-16 sm:pt-20 pb-4 border-b border-hairline flex flex-wrap items-center justify-between gap-4 z-20 bg-pitch">
        <div className="flex items-center gap-6">
          <span className="meta-label text-offwhite">SCENE / 03</span>
          <span className="meta-label text-signal">PIN · HORIZONTAL SCROLL</span>
          <span className="meta-label hidden sm:inline">COMPANIES CAROUSEL (5+ YEARS)</span>
        </div>
        <div className="flex items-center gap-4">
          <span id="h-scroll-readout" className="meta-label text-offwhite tabular-nums">REEL 00%</span>
          <div className="w-32 h-[2px] bg-hairline">
            <div id="h-scroll-bar" className="h-full bg-signal w-0"></div>
          </div>
        </div>
      </div>

      {/* Section Title Header inside Scene 03 Carousel */}
      <div className="px-5 sm:px-10 py-5 border-b border-hairline/80 z-20 bg-pitch/95">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="meta-label text-signal mb-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-signal"></span>
              CHAPTER · 03 // VERIFIED COMPANY EXPERIENCE
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tighter leading-none text-offwhite">
              COMPANIES.
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-xs text-techgrey font-mono leading-relaxed">
              Scrub horizontally across <span className="text-offwhite font-bold">5+ years of verified industry experience</span> from Larsen &amp; Toubro defence GIS to telehealth and mobile platforms.
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Scrolling Track - EXCLUSIVELY COMPANIES */}
      <div className="my-auto overflow-hidden flex items-center py-4">
        <div id="horizontal-track" className="flex items-stretch gap-6 px-5 sm:px-10 will-change-transform">

          {/* COMPANY CARD 01 */}
          <div className="w-[85vw] sm:w-[430px] shrink-0 border border-hairline bg-[#060606] hover:border-signal p-7 flex flex-col justify-between min-h-[360px] transition group">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-livegreen animate-pulse"></span>
                <span className="meta-label text-livegreen font-bold">CURRENT COMPANY</span>
              </div>
              <span className="meta-label text-signal">OCT 2025 — PRESENT</span>
            </div>
            <div className="my-auto py-6">
              <div className="meta-label mb-2">DEFENCE &amp; ENTERPRISE GIS</div>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-offwhite group-hover:text-signal transition">
                Alchemy Tecchsol India | Client: Larsen &amp; Toubro
              </h3>
              <p className="text-xs text-techgrey font-mono mt-4 leading-relaxed">
                Senior Flutter Developer in Powai, Mumbai. Architecting secure cross-platform GIS applications, GeoServer and MapTiler vector pipelines, background geofencing, and mentoring junior engineers.
              </p>
            </div>
            <div className="border-t border-hairline pt-4 flex items-center justify-between meta-label">
              <span className="text-offwhite">POWAI, MUMBAI</span>
              <span className="text-livegreen">● ACTIVE ROLE</span>
            </div>
          </div>

          {/* COMPANY CARD 02 */}
          <div className="w-[85vw] sm:w-[430px] shrink-0 border border-hairline bg-[#060606] hover:border-signal p-7 flex flex-col justify-between min-h-[360px] transition group">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="meta-label text-offwhite">HEALTHCARE &amp; TELEHEALTH</span>
              <span className="meta-label text-offwhite/80">MAR 2024 — SEP 2025</span>
            </div>
            <div className="my-auto py-6">
              <div className="meta-label mb-2">TELEMEDICINE ECOSYSTEM</div>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-offwhite group-hover:text-signal transition">
                MyDocMate
              </h3>
              <p className="text-xs text-techgrey font-mono mt-4 leading-relaxed">
                Flutter Developer &amp; Tech Lead in Navi Mumbai. Delivered Doctor, Patient, and Mentor apps with Agora RTC encrypted video consultations, on-device local LLM workflows (Ollama), and mentored 3 junior developers.
              </p>
            </div>
            <div className="border-t border-hairline pt-4 flex items-center justify-between meta-label">
              <span className="text-offwhite">NAVI MUMBAI</span>
              <span className="text-offwhite/70">1.5 YRS</span>
            </div>
          </div>

          {/* COMPANY CARD 03 */}
          <div className="w-[85vw] sm:w-[430px] shrink-0 border border-hairline bg-[#060606] hover:border-signal p-7 flex flex-col justify-between min-h-[360px] transition group">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="meta-label text-offwhite">DIGITAL &amp; MOBILE PLATFORMS</span>
              <span className="meta-label text-offwhite/80">AUG 2023 — MAR 2024</span>
            </div>
            <div className="my-auto py-6">
              <div className="meta-label mb-2">HIGH-SCALE MOBILE INTERFACES</div>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-offwhite group-hover:text-signal transition">
                It’s Digital Era Marketing Solutions
              </h3>
              <p className="text-xs text-techgrey font-mono mt-4 leading-relaxed">
                Built high-performance, responsive Flutter interfaces across multiple screen form-factors. Benchmarked and optimized rendering frames to 60fps, implemented multilingual support, and led code reviews.
              </p>
            </div>
            <div className="border-t border-hairline pt-4 flex items-center justify-between meta-label">
              <span className="text-offwhite">MUMBAI</span>
              <span className="text-offwhite/70">8 MOS</span>
            </div>
          </div>

          {/* COMPANY CARD 04 */}
          <div className="w-[85vw] sm:w-[430px] shrink-0 border border-hairline bg-[#060606] hover:border-signal p-7 flex flex-col justify-between min-h-[360px] transition group">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="meta-label text-offwhite">SOFTWARE &amp; APPS</span>
              <span className="meta-label text-offwhite/80">SEP 2022 — JUN 2023</span>
            </div>
            <div className="my-auto py-6">
              <div className="meta-label mb-2">REACTIVE STATE &amp; APIS</div>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-offwhite group-hover:text-signal transition">
                Boppo Technologies
              </h3>
              <p className="text-xs text-techgrey font-mono mt-4 leading-relaxed">
                Engineered reactive state management pipelines with BLoC, integrated REST APIs and authentication, custom UI micro-animations, and supported team members on best implementation practices.
              </p>
            </div>
            <div className="border-t border-hairline pt-4 flex items-center justify-between meta-label">
              <span className="text-offwhite">MUMBAI</span>
              <span className="text-offwhite/70">10 MOS</span>
            </div>
          </div>

          {/* COMPANY CARD 05 */}
          <div className="w-[85vw] sm:w-[430px] shrink-0 border border-hairline bg-[#060606] hover:border-signal p-7 flex flex-col justify-between min-h-[360px] transition group">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="meta-label text-offwhite">MEDIA &amp; MOBILE</span>
              <span className="meta-label text-offwhite/80">NOV 2021 — AUG 2022</span>
            </div>
            <div className="my-auto py-6">
              <div className="meta-label mb-2">END-TO-END FLUTTER APPS</div>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-offwhite group-hover:text-signal transition">
                Mediatonix
              </h3>
              <p className="text-xs text-techgrey font-mono mt-4 leading-relaxed">
                End-to-end Flutter development delivering responsive user interfaces, collaborating directly with UI/UX designers and translating client specifications into production releases.
              </p>
            </div>
            <div className="border-t border-hairline pt-4 flex items-center justify-between meta-label">
              <span className="text-offwhite">MUMBAI</span>
              <span className="text-offwhite/70">10 MOS</span>
            </div>
          </div>

          {/* PANEL 06: // EXECUTION LOG + // CAPACITY */}
          <div className="w-[90vw] sm:w-[680px] shrink-0 border border-hairline bg-[#070707] p-7 sm:p-9 flex flex-col justify-between min-h-[360px]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 my-auto">
              {/* EXECUTION LOG */}
              <div className="md:col-span-7">
                <div className="meta-label text-signal mb-4">// EXECUTION LOG (SCROLL-SYNCED)</div>
                <div className="font-mono text-xs space-y-2.5 text-techgrey">
                  <div id="exec-line-0" className="exec-line active-log">
                    <span className="text-dimgrey mr-3">01</span>const builder = spawn({`{ id: `}<span className="text-signal">'sagar_singh'</span>{` }`})
                  </div>
                  <div id="exec-line-1" className="exec-line">
                    <span className="text-dimgrey mr-3">02</span>await builder.architect(cleanDomainLayer)
                  </div>
                  <div id="exec-line-2" className="exec-line">
                    <span className="text-dimgrey mr-3">03</span>agoraRtc.connect({`{ latency: `}<span className="text-signal">'sub_50ms'</span>{` }`})
                  </div>
                  <div id="exec-line-3" className="exec-line">
                    <span className="text-dimgrey mr-3">04</span>llmAgent.stream({`{ model: `}<span className="text-offwhite">'gemini_openai'</span>{` }`})
                  </div>
                  <div id="exec-line-4" className="exec-line">
                    <span className="text-dimgrey mr-3">05</span>if (tests.verified) pipeline.shipToProd()
                  </div>
                </div>
              </div>

              {/* CAPACITY */}
              <div className="md:col-span-5 md:border-l md:border-hairline md:pl-6 flex flex-col justify-between">
                <div className="meta-label text-offwhite mb-4">// CAPACITY</div>
                <div className="space-y-2.5 text-xs tracking-[0.12em] uppercase text-offwhite font-mono">
                  <div>— SENIOR FLUTTER DEVELOPER</div>
                  <div>— AI &amp; LOCAL LLM WORKFLOWS</div>
                  <div>— DEFENCE &amp; ENTERPRISE SYSTEMS</div>
                  <div className="text-signal">— 6 JUNIOR DEVS MENTORED</div>
                </div>
              </div>
            </div>

            <div className="border-t border-hairline pt-4 flex items-center justify-between meta-label">
              <span>SYS.VERIFY // 100% PASS</span>
              <span className="text-livegreen">● PRODUCTION READY</span>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar Inside Pinned Horizontal Section */}
      <div className="px-5 sm:px-10 py-4 border-t border-hairline flex items-center justify-between meta-label z-20 bg-pitch">
        <span>CHAPTER 03 // HORIZONTAL TELEMETRY</span>
        <span className="text-offwhite">SAGAR SINGH · VERIFIED COMPANIES</span>
      </div>
    </section>
  );
}
