import { content } from '../../data';
export default function ContactFooter() {
  return (
<footer id="scene-07" className="px-5 sm:px-10 pt-16 sm:pt-24 pb-10 bg-pitch">

        
        <div className="flex items-center justify-between border-b border-hairline pb-5 mb-14">
            <div className="meta-label text-offwhite">{content.ContactFooter.text07FinalSignal}</div>
            <div className="meta-label text-livegreen flex items-center gap-2"><span className="live-dot"></span>{content.ContactFooter.nowTakingProjects}</div>
        </div>

        
        <div className="max-w-6xl mb-14">
            <div className="meta-label text-signal mb-3">{content.ContactFooter.sagarSinghDirectDispatch}</div>
            <h2
                className="font-display font-black text-5xl sm:text-8xl lg:text-9xl uppercase tracking-tighter leading-[0.86] text-offwhite mb-8">{content.ContactFooter.sagarSingh}<br />
                <span className="text-signal">{content.ContactFooter.nowTakingProjects2}</span>
            </h2>
            <p className="text-xs sm:text-sm text-techgrey leading-relaxed max-w-xl font-mono">{content.ContactFooter.letSEngineerMissionCriticalSystems}</p>
        </div>

        
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-20 border-b border-hairline">
            <button onClick={(event) => window.portfolioActions?.openBriefModal()}
                className="px-8 py-5 bg-offwhite text-black font-mono text-xs font-bold tracking-[0.16em] uppercase hover:bg-signal hover:text-black transition text-left sm:text-center">{content.ContactFooter.startAProject}</button>

            <button onClick={(event) => window.portfolioActions?.copyEmailAddress()}
                className="px-6 py-4 border border-hairline hover:border-offwhite text-left transition group">
                <div className="text-xs sm:text-sm font-mono text-offwhite group-hover:text-signal transition">{content.ContactFooter.imsinghsagarGmailCom}</div>
                <div className="meta-label mt-1">{content.ContactFooter.clickToCopyDirectResponseWithin}</div>
            </button>

            <a href={content.ContactFooter.tel918591771347Link}
                className="px-6 py-4 border border-hairline hover:border-offwhite text-left transition group">
                <div className="text-xs sm:text-sm font-mono text-offwhite group-hover:text-signal transition">{content.ContactFooter.text918591771347}</div>
                <div className="meta-label mt-1">{content.ContactFooter.directVoiceCallMumbaiIn}</div>
            </a>
        </div>

        
        <div className="flex flex-wrap items-center gap-4 py-8 border-b border-hairline">
            <span className="meta-label text-techgrey mr-2">{content.ContactFooter.verifiedChannels}</span>
            <a href={content.ContactFooter.wwwLinkedinComInSagarSinghLink} target="_blank" rel="noopener noreferrer"
                className="px-4 py-2 border border-hairline hover:border-signal text-xs font-mono text-offwhite hover:text-signal transition">{content.ContactFooter.linkedin}</a>
            <a href={content.ContactFooter.githubComSagarsingh11Link} target="_blank" rel="noopener noreferrer"
                className="px-4 py-2 border border-hairline hover:border-signal text-xs font-mono text-offwhite hover:text-signal transition">{content.ContactFooter.github}</a>
            
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-b border-hairline">
            <div>
                <div className="meta-label mb-2">{content.ContactFooter.operator}</div>
                <div className="text-xs font-mono text-offwhite">{content.ContactFooter.sagarSinghSeniorFlutterAiSystems}</div>
            </div>
            <div>
                <div className="meta-label mb-2">{content.ContactFooter.stack}</div>
                <div className="text-xs font-mono text-offwhite">{content.ContactFooter.flutterDartOllamaTcpUdpGeoserver}</div>
            </div>
            <div>
                <div className="meta-label mb-2">{content.ContactFooter.coordinates}</div>
                <div className="text-xs font-mono text-offwhite">{content.ContactFooter.mumbaiMaharashtraIndiaRemoteReady}</div>
            </div>
            <div>
                <div className="meta-label mb-2">{content.ContactFooter.availability}</div>
                <div className="text-xs font-mono text-livegreen">{content.ContactFooter.text5YrsExpImmediate}</div>
            </div>
        </div>

        
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <span
                    className="w-5 h-5 border border-offwhite/80 flex items-center justify-center text-[10px] font-bold">{content.ContactFooter.s}</span>
                <span className="meta-label text-offwhite">{content.ContactFooter.text2026SagarSinghAllSystemsOperational}</span>
            </div>
            <div className="meta-label">{content.ContactFooter.seniorDeveloperShippingNow}</div>
            <button onClick={(event) => window.portfolioActions?.scrollToTopReel(event)}
                className="meta-label text-offwhite hover:text-signal transition cursor-pointer">{content.ContactFooter.endOfReel}</button>
        </div>
    </footer>
  );
}
