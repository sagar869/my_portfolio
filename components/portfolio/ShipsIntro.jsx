import { content } from '../../data';
export default function ShipsIntro() {
  return (
<section id="scene-03-intro"
        className="min-h-[80vh] flex flex-col justify-between border-b border-hairline px-5 sm:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-hairline pb-5">
            <div className="meta-label text-offwhite">{content.ShipsIntro.chapter03}</div>
            <div className="meta-label">{content.ShipsIntro.oneThousandShips}</div>
            <div className="meta-label hidden sm:block text-signal">{content.ShipsIntro.spatialCount}</div>
            <div className="meta-label text-right text-offwhite">{content.ShipsIntro.pinHorizontalScroll}</div>
        </div>

        <div className="my-auto py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
                <div className="meta-label text-signal mb-3">{content.ShipsIntro.spatialCountCommitsDeployments}</div>
                <div id="spatial-counter"
                    className="font-display font-black text-[clamp(5rem,18vw,16rem)] leading-[0.82] tracking-tighter text-offwhite tabular-nums">{content.ShipsIntro.text0}</div>
            </div>
            <div className="lg:col-span-5 space-y-4 border-l border-hairline pl-6">
                <div className="meta-label text-offwhite">{content.ShipsIntro.soloOperatorVelocity}</div>
                <p className="text-xs sm:text-sm text-techgrey font-mono leading-relaxed">{content.ShipsIntro.everyCommitDomainEntityAgoraReal}<span className="text-offwhite">{content.ShipsIntro.sagarSingh}</span>{content.ShipsIntro.scrollDownToScrubHorizontallyAcross}</p>
                <div className="meta-label text-signal">{content.ShipsIntro.text10FlagshipApps1000Production}</div>
            </div>
        </div>

        <div className="pt-4 border-t border-hairline flex items-center justify-between">
            <span className="meta-label">{content.ShipsIntro.counterScrubActive}</span>
            <span className="meta-label text-offwhite">{content.ShipsIntro.nextHorizontalReel}</span>
        </div>
    </section>
  );
}
