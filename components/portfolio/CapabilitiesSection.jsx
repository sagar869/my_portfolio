import { content } from '../../data';
export default function CapabilitiesSection() {
  return (
<section id="scene-04"
        className="h-screen pt-14 border-b border-hairline px-5 sm:px-10 py-12 flex flex-col justify-between overflow-hidden bg-pitch">
        
        <div className="pt-8 flex items-center justify-between border-b border-hairline pb-4">
            <div className="meta-label text-offwhite">{content.CapabilitiesSection.text04Capabilities}</div>
            <div className="meta-label text-signal">{content.CapabilitiesSection.pinStateMachineTypographicTransform}</div>
            <div id="state-scroll-hint" className="meta-label hidden sm:block">{content.CapabilitiesSection.scrollToCycleStates0103}</div>
        </div>

        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto">
            
            <div className="lg:col-span-7 space-y-3">
                <div onClick={(event) => window.portfolioActions?.setCapabilityState(0)} onMouseEnter={() => window.portfolioActions?.setCapabilityState(0)} id="cap-trigger-0"
                    className="state-trigger active flex items-baseline gap-4">
                    <span className="meta-label text-signal">{content.CapabilitiesSection.text01}</span><span>{content.CapabilitiesSection.think}</span>
                </div>
                <div onClick={(event) => window.portfolioActions?.setCapabilityState(1)} onMouseEnter={() => window.portfolioActions?.setCapabilityState(1)} id="cap-trigger-1"
                    className="state-trigger flex items-baseline gap-4">
                    <span className="meta-label">{content.CapabilitiesSection.text02}</span><span>{content.CapabilitiesSection.build}</span>
                </div>
                <div onClick={(event) => window.portfolioActions?.setCapabilityState(2)} onMouseEnter={() => window.portfolioActions?.setCapabilityState(2)} id="cap-trigger-2"
                    className="state-trigger flex items-baseline gap-4">
                    <span className="meta-label">{content.CapabilitiesSection.text03}</span><span>{content.CapabilitiesSection.ship}</span>
                </div>
            </div>

            
            <div className="lg:col-span-5 border-l border-hairline pl-6 sm:pl-10 py-6 space-y-6">
                <div className="flex items-center justify-between">
                    <div id="cap-state-index" className="meta-label text-signal">{content.CapabilitiesSection.state01Think}</div>
                    <div id="cap-state-badge" className="meta-label text-offwhite border border-hairline px-2 py-0.5">{content.CapabilitiesSection.architecture}</div>
                </div>

                
                <p id="cap-state-copy"
                    className="font-display font-extrabold text-2xl sm:text-4xl text-offwhite leading-tight uppercase tracking-tight">{content.CapabilitiesSection.followTheProblemBeyondTheFirst}</p>

                
                <p id="cap-state-detail" className="text-xs sm:text-sm text-techgrey font-mono leading-relaxed">{content.CapabilitiesSection.strictCleanArchitectureMvvmBoundariesPure}</p>

                
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-hairline">
                    <div>
                        <div className="meta-label mb-1">{content.CapabilitiesSection.text01Think}</div>
                        <div className="h-1 bg-hairline overflow-hidden">
                            <div id="state-bar-0" className="h-full bg-signal w-full transition-all duration-300"></div>
                        </div>
                    </div>
                    <div>
                        <div className="meta-label mb-1">{content.CapabilitiesSection.text02Build}</div>
                        <div className="h-1 bg-hairline overflow-hidden">
                            <div id="state-bar-1" className="h-full bg-signal w-0 transition-all duration-300"></div>
                        </div>
                    </div>
                    <div>
                        <div className="meta-label mb-1">{content.CapabilitiesSection.text03Ship}</div>
                        <div className="h-1 bg-hairline overflow-hidden">
                            <div id="state-bar-2" className="h-full bg-signal w-0 transition-all duration-300"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        
        <div className="pt-4 border-t border-hairline flex items-center justify-between">
            <div className="meta-label">{content.CapabilitiesSection.stateMachine04}</div>
            <div className="meta-label text-offwhite">{content.CapabilitiesSection.typographicTransformActive}</div>
        </div>
    </section>
  );
}
