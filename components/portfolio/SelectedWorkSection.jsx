import { content, selectedWorks, projectDetails } from '../../data';
export default function SelectedWorkSection() {
  return (
<section id="chapter-04" className="border-b border-hairline scroll-mt-16 px-5 sm:px-10 py-16 sm:py-28">

        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-hairline pb-5 mb-12">
            <div className="meta-label text-offwhite">{content.SelectedWorkSection.chapter04}</div>
            <div className="meta-label">{content.SelectedWorkSection.selectedWork}</div>
            <div className="meta-label hidden sm:block">{content.SelectedWorkSection.text12ProductionSystems}</div>
            <div className="meta-label text-right text-signal">{content.SelectedWorkSection.hoverClick}</div>
        </div>

        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-6">
                <h2
                    className="font-display font-black text-7xl sm:text-9xl uppercase tracking-tighter leading-none text-offwhite">{content.SelectedWorkSection.work}</h2>
            </div>
            <div className="lg:col-span-6">
                <p className="text-xs sm:text-sm text-techgrey leading-relaxed max-w-xl font-mono">{content.SelectedWorkSection.aRunningIndexOfFlagshipSystems}<span className="text-offwhite">{content.SelectedWorkSection.sagarSingh}</span>{content.SelectedWorkSection.hoverAnyRowToInspectThe}</p>
            </div>
        </div>

        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

            
            <div className="lg:col-span-8 border-t border-hairline">
                <div className="hidden sm:grid sm:grid-cols-12 py-3 border-b border-hairline meta-label">
                    <div className="col-span-1">{content.SelectedWorkSection.idx}</div>
                    <div className="col-span-4">{content.SelectedWorkSection.project}</div>
                    <div className="col-span-3">{content.SelectedWorkSection.roleDomain}</div>
                    <div className="col-span-2">{content.SelectedWorkSection.stack}</div>
                    <div className="col-span-1 text-right">{content.SelectedWorkSection.year}</div>
                    <div className="col-span-1 text-right">{content.SelectedWorkSection.spec}</div>
                </div>

                
                <div id="work-index-rows" className="divide-y divide-hairline">
                    {selectedWorks.map((item, index) => (
                        <a key={item.idx} href={`/projects/${index}`}
                            onMouseEnter={() => window.portfolioActions?.updateWorkPreview(index)}
                            onFocus={() => window.portfolioActions?.updateWorkPreview(index)}
                            className="work-row py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline cursor-pointer group hover:bg-[#090909] transition px-3 border-b border-hairline/60">
                            <div className="sm:col-span-1 meta-label group-hover:text-signal font-bold">{item.idx}</div>
                            <div className="sm:col-span-4 font-display font-extrabold text-base sm:text-lg uppercase tracking-tight text-offwhite group-hover:translate-x-1.5 transition flex items-center gap-2">{item.title}</div>
                            <div className="sm:col-span-3 meta-label text-offwhite/80 truncate">{item.role}</div>
                            <div className="sm:col-span-2 meta-label truncate text-techgrey">{item.stack}</div>
                            <div className="sm:col-span-1 meta-label sm:text-right text-offwhite/60">{item.year}</div>
                            <div className="sm:col-span-1 meta-label sm:text-right text-signal group-hover:text-offwhite font-bold">{projectDetails.spec}</div>
                        </a>
                    ))}
                </div>
            </div>

            
            <div className="lg:col-span-4 lg:sticky lg:top-24 border border-hairline bg-[#050505] p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-hairline pb-3">
                    <span className="meta-label text-offwhite">{content.SelectedWorkSection.preview}</span>
                    <span id="preview-code" className="meta-label text-signal">{content.SelectedWorkSection.artefact01}</span>
                </div>

                
                <div
                    className="border border-hairline bg-pitch p-5 relative h-56 flex flex-col justify-between overflow-hidden group">
                    <img id="preview-img" alt=""
                        className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition pointer-events-none" />
                    <div className="flex justify-between items-center meta-label z-10">
                        <span id="preview-year" className="text-signal">{content.SelectedWorkSection.text2025}</span>
                        <span id="preview-role">{content.SelectedWorkSection.telehealthAgoraRtc}</span>
                    </div>

                    
                    <div id="preview-bg-glyph"
                        className="absolute -right-3 -bottom-6 font-display font-black text-[9rem] leading-none text-white/[0.04] select-none pointer-events-none">{content.SelectedWorkSection.text01}</div>

                    <div id="preview-ascii"
                        className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-offwhite z-10">{content.SelectedWorkSection.mdmTelehealthCore}</div>

                    <div className="flex justify-between items-center meta-label border-t border-hairline pt-2 z-10">
                        <span id="preview-stack" className="text-offwhite">{content.SelectedWorkSection.flutterDartAgoraSdk}</span>
                        <span className="text-livegreen">{content.SelectedWorkSection.verified}</span>
                    </div>
                </div>

                <p id="preview-desc" className="text-xs text-techgrey leading-relaxed font-mono min-h-[60px]"></p>

                <div>
                    <a id="preview-full-page-btn" href={content.SelectedWorkSection.projects0Link}
                        className="block text-center w-full py-4 border border-signal bg-signal text-black hover:bg-offwhite meta-label transition font-bold cursor-pointer">{content.SelectedWorkSection.openFullscreenProjectDetails}</a>
                </div>
            </div>
        </div>
    </section>
  );
}
