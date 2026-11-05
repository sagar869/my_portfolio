import { content } from '../../data';
export default function SiteHeader() {
  return (
<header className="fixed top-0 left-0 right-0 z-50 bg-pitch/90 backdrop-blur-md border-b border-hairline">
        <div className="px-5 sm:px-10 h-14 flex items-center justify-between">
            
            <a href={content.SiteHeader.topLink} className="flex items-center gap-3 group">
                <span
                    className="w-6 h-6 border border-offwhite/80 flex items-center justify-center text-[11px] font-bold group-hover:bg-signal group-hover:border-signal group-hover:text-black transition">{content.SiteHeader.s}</span>
                <span className="text-[11px] tracking-[0.18em] uppercase font-medium text-offwhite">
                    <span className="font-bold">{content.SiteHeader.sagarSingh}</span>
                </span>
            </a>

            
            <nav className="hidden md:flex items-center gap-8 lg:gap-10">
                <a href={content.SiteHeader.scene02Link} className="meta-label hover:text-offwhite transition"><span
                        className="text-dimgrey mr-1">{content.SiteHeader.text01}</span>{content.SiteHeader.about}</a>
                <a href={content.SiteHeader.scene03IntroLink} className="meta-label hover:text-offwhite transition"><span
                        className="text-dimgrey mr-1">{content.SiteHeader.text02}</span>{content.SiteHeader.ships}</a>
                <a href={content.SiteHeader.scene04Link} className="meta-label hover:text-offwhite transition"><span
                        className="text-dimgrey mr-1">{content.SiteHeader.text03}</span>{content.SiteHeader.states}</a>
                <a href={content.SiteHeader.chapter04Link} className="meta-label hover:text-offwhite transition"><span
                        className="text-dimgrey mr-1">{content.SiteHeader.text04}</span>{content.SiteHeader.work}</a>
                <a href={content.SiteHeader.companiesHistoryLink} className="meta-label hover:text-offwhite transition"><span
                        className="text-dimgrey mr-1">{content.SiteHeader.text05}</span>{content.SiteHeader.experience}</a>
                <a href={content.SiteHeader.scene05Link} className="meta-label hover:text-offwhite transition"><span
                        className="text-dimgrey mr-1">{content.SiteHeader.text06}</span>{content.SiteHeader.index}</a>
                <a href={content.SiteHeader.scene07Link} className="meta-label hover:text-offwhite transition"><span
                        className="text-dimgrey mr-1">{content.SiteHeader.text07}</span>{content.SiteHeader.contact}</a>
            </nav>

            
            <div className="flex items-center gap-5">
                <div className="hidden sm:flex items-center gap-2 meta-label">
                    <span>{content.SiteHeader.frame}</span>
                    <span id="global-frame-num" className="text-offwhite tabular-nums">{content.SiteHeader.text001}</span>
                </div>
                <a href={content.SiteHeader.scene07Link2}
                    className="flex items-center gap-2.5 meta-label text-offwhite hover:text-signal transition">
                    <span className="live-dot animate-pulse"></span>
                    <span id="scroll-pct-nav" className="tabular-nums text-signal">{content.SiteHeader.text000100}</span>
                    <span className="hidden sm:inline">{content.SiteHeader.shippingNow}</span>
                </a>
            </div>
        </div>
    </header>
  );
}
