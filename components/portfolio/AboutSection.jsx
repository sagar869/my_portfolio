import { content } from '../../data';
export default function AboutSection() {
  return (
<section id="scene-02"
        className="h-screen flex flex-col justify-between border-b border-hairline px-5 sm:px-10 py-10 sm:py-14 overflow-hidden relative">

        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-hairline pb-5 relative z-10">
            <div className="meta-label text-offwhite">{content.AboutSection.scene02Inside}</div>
            <div id="scene02-frame" className="meta-label text-signal tabular-nums">{content.AboutSection.frame001}</div>
            <div className="meta-label hidden sm:block">{content.AboutSection.pinActive}</div>
            <div id="scene02-depth" className="meta-label text-right tabular-nums">{content.AboutSection.depth000m}</div>
        </div>

        
        <div className="my-auto py-8 relative z-10">
            <div className="space-y-1 sm:space-y-2">
                <div className="line-mask">
                    <div id="m-line-1" className="manifesto-line text-offwhite">{content.AboutSection.think}</div>
                </div>
                <div className="line-mask">
                    <div id="m-line-2" className="manifesto-line text-offwhite">{content.AboutSection.beyond}</div>
                </div>
                <div className="line-mask">
                    <div id="m-line-3" className="manifesto-line text-techgrey">{content.AboutSection.theTutorial}</div>
                </div>
                <div className="line-mask">
                    <div id="m-line-4" className="manifesto-line text-signal">{content.AboutSection.intoProduction}</div>
                </div>
            </div>
        </div>

        
        <div className="pt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-4 relative z-10">
            <div className="meta-label">{content.AboutSection.sagarSingh5YearsShippingProduction}</div>
            <div className="flex items-center gap-4">
                <span className="meta-label text-offwhite">{content.AboutSection.cleanArchitectureBlocLocalLlmOllama}</span>
                <div className="w-28 h-[2px] bg-hairline overflow-hidden">
                    <div id="scene02-bar" className="h-full bg-signal w-0"></div>
                </div>
            </div>
        </div>
    </section>
  );
}
