import { content } from '../../data';
export default function PortfolioOverlays() {
  return (
<>
<div className="fixed top-0 left-0 right-0 h-[2px] bg-transparent z-[70] pointer-events-none">
        <div id="global-progress-bar" className="h-full bg-signal w-0"></div>
    </div>

    
    <div id="mono-toast"
        className="fixed bottom-6 right-6 z-[100] hidden border border-offwhite bg-pitch px-4 py-2.5 text-[11px] tracking-[0.14em] uppercase">
        <span className="text-signal mr-2">{content.PortfolioOverlays.textSymbol}</span>
        <span id="mono-toast-text">{content.PortfolioOverlays.copiedToClipboard}</span>
    </div>

    
    <div id="brief-modal"
        className="fixed inset-0 z-[90] hidden items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm">
        <div className="w-full max-w-xl border border-hairlineHover bg-pitch p-6 sm:p-10">
            <div className="flex items-center justify-between border-b border-hairline pb-4 mb-6">
                <div className="meta-label text-signal">{content.PortfolioOverlays.signal07StartAProjectWith}</div>
                <button onClick={(event) => window.portfolioActions?.closeBriefModal()} className="meta-label hover:text-offwhite transition">{content.PortfolioOverlays.close}</button>
            </div>

            <form onSubmit={(event) => window.portfolioActions?.submitProjectBrief(event)} className="space-y-5 font-mono text-xs">
                <div>
                    <label htmlFor="brief-name" className="block meta-label mb-2">{content.PortfolioOverlays.text01YourNameOrOrganization}</label>
                    <input type="text" id="brief-name" required placeholder={content.PortfolioOverlays.eGFounderCtoPlaceholder}
                        className="w-full bg-pitch border border-hairline px-3.5 py-3 text-offwhite focus:outline-none focus:border-signal" />
                </div>
                <div>
                    <label htmlFor="brief-email" className="block meta-label mb-2">{content.PortfolioOverlays.text02ReturnEmail}</label>
                    <input type="email" id="brief-email" required placeholder={content.PortfolioOverlays.youDomainComPlaceholder}
                        className="w-full bg-pitch border border-hairline px-3.5 py-3 text-offwhite focus:outline-none focus:border-signal" />
                </div>
                <div>
                    <label htmlFor="brief-msg" className="block meta-label mb-2">{content.PortfolioOverlays.text03SystemScope}</label>
                    <textarea id="brief-msg" rows="3" required
                        placeholder={content.PortfolioOverlays.flutterMobileWebSupabaseFirebaseBackendPlaceholder}
                        className="w-full bg-pitch border border-hairline px-3.5 py-3 text-offwhite focus:outline-none focus:border-signal"></textarea>
                </div>
                <button type="submit"
                    className="w-full py-4 bg-signal text-black font-bold tracking-[0.16em] uppercase text-xs hover:bg-offwhite transition">{content.PortfolioOverlays.transmitSignal}</button>
            </form>
        </div>
    </div>
    </>
  );
}
