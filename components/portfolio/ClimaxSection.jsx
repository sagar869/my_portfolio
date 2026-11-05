import { content } from '../../data';
export default function ClimaxSection() {
  return (
<section id="scene-06"
        className="bg-signal text-black min-h-screen flex flex-col justify-between px-5 sm:px-10 py-12 sm:py-16 border-b border-black relative overflow-hidden">

        
        <div id="climax-watermark"
            className="absolute right-[-4vw] top-1/2 -translate-y-1/2 font-display font-black text-[48vw] leading-none text-black/[0.07] select-none pointer-events-none will-change-transform">{content.ClimaxSection.s}</div>

        
        <div
            className="flex items-center justify-between border-b border-black/25 pb-4 text-[10px] tracking-[0.16em] uppercase font-mono font-bold relative z-10">
            <span>{content.ClimaxSection.text06Climax}</span>
            <span>{content.ClimaxSection.theOnlyLargeColorMoment}</span>
        </div>

        
        <div id="climax-content" className="my-auto py-12 relative z-10">
            <div className="font-display font-black text-3xl sm:text-6xl uppercase tracking-tight leading-none mb-6">
                <div>{content.ClimaxSection.seniorDeveloperArchitect}</div>
                <div>{content.ClimaxSection.buildingMissionCriticalSystems}</div>
            </div>

            <div
                className="font-display font-black uppercase leading-[0.82] tracking-[-0.055em] text-[clamp(3.6rem,14.5vw,18.5rem)] select-none">{content.ClimaxSection.sagarSingh}</div>
        </div>

        
        <div
            className="flex items-center justify-between border-t border-black/25 pt-4 text-[10px] tracking-[0.16em] uppercase font-mono font-bold relative z-10">
            <span>{content.ClimaxSection.signalMax}</span>
            <span id="climax-frame" className="tabular-nums">{content.ClimaxSection.frame072}</span>
        </div>
    </section>
  );
}
