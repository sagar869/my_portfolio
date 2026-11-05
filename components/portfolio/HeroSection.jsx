import { content } from '../../data';
export default function HeroSection() {
  return (
<section id="top"
        className="relative h-screen pt-14 flex flex-col justify-between border-b border-hairline px-5 sm:px-10 py-6 overflow-hidden">

        
        <div className="pt-3 grid grid-cols-2 sm:grid-cols-5 gap-4 border-b border-hairline pb-4 relative z-10">
            <div className="meta-label">{content.HeroSection.n190760E728777}</div>
            <div className="meta-label hidden sm:block">{content.HeroSection.reel001Take07}</div>
            <div className="meta-label hidden sm:block text-offwhite">{content.HeroSection.soloOperator}</div>
            <div className="meta-label hidden sm:block">{content.HeroSection.text2026Q4}</div>
            <div className="meta-label text-right flex items-center justify-end gap-2 text-offwhite">
                <span className="live-dot"></span>{content.HeroSection.availableForHire}</div>
        </div>

        
        <div id="hero-stage" className="my-auto py-6 flex flex-col items-center justify-center relative z-10">
            
            <div id="hero-meta-top" className="w-full flex items-center justify-between mb-4">
                <span className="meta-label text-signal">{content.HeroSection.sEnterSagarSingh}</span>
                <span className="meta-label hidden sm:inline">{content.HeroSection.seniorFlutterDeveloperAiLocalLlm}</span>
                <span id="hero-frame-tag" className="meta-label text-offwhite tabular-nums">{content.HeroSection.frame001}</span>
            </div>

            
            <div className="w-full overflow-hidden py-2">
                <h1 id="hero-wordmark" className="sagar-hero-wordmark w-full flex flex-col leading-[0.83]"
                    aria-label={content.HeroSection.sagarSinghLabel}>
                    <span id="hero-word-sagar" className="flex justify-between w-full">
                        <span className="sagar-char">{content.HeroSection.s}</span><span className="sagar-char">{content.HeroSection.a}</span><span
                            className="sagar-char">{content.HeroSection.g}</span><span className="sagar-char">{content.HeroSection.a2}</span><span
                            className="sagar-char">{content.HeroSection.r}</span>
                    </span>
                    <span id="hero-word-singh" className="flex justify-between w-full text-offwhite/95">
                        <span className="sagar-char">{content.HeroSection.s2}</span><span className="sagar-char">{content.HeroSection.i}</span><span
                            className="sagar-char">{content.HeroSection.n}</span><span className="sagar-char">{content.HeroSection.g2}</span><span
                            className="sagar-char">{content.HeroSection.h}</span>
                    </span>
                </h1>
            </div>
        </div>

        
        <div id="hero-bottom-bar" className="space-y-5 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pt-5 border-t border-hairline">
                
                <div className="md:col-span-5">
                    <p className="text-xs sm:text-sm text-offwhite/90 leading-relaxed max-w-md font-mono">{content.HeroSection.sagarSinghSeniorFlutterDeveloperWith}</p>
                </div>

                
                <div className="md:col-span-4 space-y-1">
                    <div className="text-[11px] tracking-[0.16em] uppercase text-offwhite">{content.HeroSection.aiLocalLlmIntegration}</div>
                    <div className="meta-label">{content.HeroSection.cleanArchitectureBlocOfflineTcpUdp}</div>
                </div>

                
                <div className="md:col-span-3 md:text-right space-y-2">
                    <div className="flex items-center md:justify-end gap-3">
                        <span className="meta-label text-offwhite">{content.HeroSection.scrollToEnter}</span>
                        <span id="hero-scroll-counter" className="meta-label text-signal tabular-nums">{content.HeroSection.text000100}</span>
                    </div>
                    <div className="w-full md:w-44 ml-auto h-[2px] bg-hairline overflow-hidden">
                        <div id="hero-scrub-bar" className="h-full bg-signal w-0"></div>
                    </div>
                </div>
            </div>

            
            <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-6">
                    <span className="meta-label text-offwhite">{content.HeroSection.signal01}</span>
                    <span className="meta-label">{content.HeroSection.sagarDev}</span>
                    <span className="meta-label text-livegreen">{content.HeroSection.online}</span>
                </div>
                <div id="live-xyz-coords" className="meta-label text-techgrey tabular-nums">{content.HeroSection.x042819Y091244}</div>
            </div>
        </div>
    </section>
  );
}
