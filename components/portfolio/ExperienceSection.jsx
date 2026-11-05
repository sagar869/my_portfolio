import { content } from '../../data';
export default function ExperienceSection() {
  return (
<section id="companies-history"
        className="border-b border-hairline scroll-mt-16 px-5 sm:px-10 py-16 sm:py-28 bg-[#020202]">
        
        <div className="flex items-center justify-between border-b border-hairline pb-5 mb-14">
            <div className="flex items-center gap-3">
                <span
                    className="w-5 h-5 border border-offwhite flex items-center justify-center text-[10px] font-bold">{content.ExperienceSection.s}</span>
                <span className="meta-label text-offwhite">{content.ExperienceSection.text05ExperienceWorkHistory}</span>
            </div>
            <div className="meta-label text-signal">{content.ExperienceSection.text5Years5Companies6Devs}</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
            <div className="lg:col-span-5">
                <h2
                    className="font-display font-black text-4xl sm:text-7xl uppercase tracking-tighter leading-none text-offwhite mb-4">{content.ExperienceSection.companies}<br /><span className="text-signal">{content.ExperienceSection.careerTimeline}</span>
                </h2>
                <p className="text-xs sm:text-sm text-techgrey leading-relaxed font-mono">{content.ExperienceSection.aVerifiedRecordOfFullTime}</p>
            </div>

            
            <div className="lg:col-span-7 space-y-6">

                
                <div className="border border-hairline hover:border-signal p-6 bg-[#040404] transition group">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3 mb-4">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-livegreen animate-pulse"></span>
                            <span className="meta-label text-livegreen font-bold">{content.ExperienceSection.presentPosition}</span>
                        </div>
                        <span className="meta-label text-signal">{content.ExperienceSection.oct2025Present}</span>
                    </div>
                    <div className="space-y-2">
                        <div
                            className="font-display font-extrabold text-xl sm:text-2xl text-offwhite uppercase tracking-tight group-hover:text-signal transition">{content.ExperienceSection.alchemyTecchsolIndiaClientLarsenToubro}</div>
                        <div className="meta-label text-offwhite/80">{content.ExperienceSection.seniorFlutterDeveloperPowaiMumbai}</div>
                        <p className="text-xs text-techgrey font-mono leading-relaxed pt-2">{content.ExperienceSection.developingSecureMissionCriticalCrossPlatform}</p>
                    </div>
                </div>

                
                <div className="border border-hairline hover:border-signal p-6 bg-[#040404] transition group">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3 mb-4">
                        <span className="meta-label text-offwhite">{content.ExperienceSection.healthcareTelehealth}</span>
                        <span className="meta-label text-offwhite/80">{content.ExperienceSection.mar2024Sep2025}</span>
                    </div>
                    <div className="space-y-2">
                        <div
                            className="font-display font-extrabold text-xl sm:text-2xl text-offwhite uppercase tracking-tight group-hover:text-signal transition">{content.ExperienceSection.mydocmate}</div>
                        <div className="meta-label text-offwhite/80">{content.ExperienceSection.flutterDeveloperTechLeadNaviMumbai}</div>
                        <p className="text-xs text-techgrey font-mono leading-relaxed pt-2">{content.ExperienceSection.architectedMultiAppTelemedicineEcosystemMdm}</p>
                    </div>
                </div>

                
                <div className="border border-hairline hover:border-signal p-6 bg-[#040404] transition group">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3 mb-4">
                        <span className="meta-label text-offwhite">{content.ExperienceSection.digitalMobilePlatforms}</span>
                        <span className="meta-label text-offwhite/80">{content.ExperienceSection.aug2023Mar2024}</span>
                    </div>
                    <div className="space-y-2">
                        <div
                            className="font-display font-extrabold text-xl sm:text-2xl text-offwhite uppercase tracking-tight group-hover:text-signal transition">{content.ExperienceSection.itSDigitalEraMarketingSolutions}</div>
                        <div className="meta-label text-offwhite/80">{content.ExperienceSection.flutterDeveloperMumbai}</div>
                        <p className="text-xs text-techgrey font-mono leading-relaxed pt-2">{content.ExperienceSection.builtHighPerformanceResponsiveFlutterInterfaces}</p>
                    </div>
                </div>

                
                <div className="border border-hairline hover:border-signal p-6 bg-[#040404] transition group">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3 mb-4">
                        <span className="meta-label text-offwhite">{content.ExperienceSection.softwareApps}</span>
                        <span className="meta-label text-offwhite/80">{content.ExperienceSection.sep2022Jun2023}</span>
                    </div>
                    <div className="space-y-2">
                        <div
                            className="font-display font-extrabold text-xl sm:text-2xl text-offwhite uppercase tracking-tight group-hover:text-signal transition">{content.ExperienceSection.boppoTechnologies}</div>
                        <div className="meta-label text-offwhite/80">{content.ExperienceSection.flutterDeveloperMumbai2}</div>
                        <p className="text-xs text-techgrey font-mono leading-relaxed pt-2">{content.ExperienceSection.engineeredReactiveStateManagementPipelinesWith}</p>
                    </div>
                </div>

                
                <div className="border border-hairline hover:border-signal p-6 bg-[#040404] transition group">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3 mb-4">
                        <span className="meta-label text-offwhite">{content.ExperienceSection.mediaMobile}</span>
                        <span className="meta-label text-offwhite/80">{content.ExperienceSection.nov2021Aug2022}</span>
                    </div>
                    <div className="space-y-2">
                        <div
                            className="font-display font-extrabold text-xl sm:text-2xl text-offwhite uppercase tracking-tight group-hover:text-signal transition">{content.ExperienceSection.mediatonix}</div>
                        <div className="meta-label text-offwhite/80">{content.ExperienceSection.flutterDeveloperMumbai3}</div>
                        <p className="text-xs text-techgrey font-mono leading-relaxed pt-2">{content.ExperienceSection.endToEndFlutterDevelopmentDelivering}</p>
                    </div>
                </div>

            </div>
        </div>
    </section>
  );
}
