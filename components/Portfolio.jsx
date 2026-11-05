"use client";

import { useEffect } from 'react';
import PortfolioOverlays from './portfolio/PortfolioOverlays';
import SiteHeader from './portfolio/SiteHeader';
import HeroSection from './portfolio/HeroSection';
import AboutSection from './portfolio/AboutSection';
import ShipsIntro from './portfolio/ShipsIntro';
import ProjectReel from './portfolio/ProjectReel';
import CapabilitiesSection from './portfolio/CapabilitiesSection';
import SelectedWorkSection from './portfolio/SelectedWorkSection';
import BuilderIndexSection from './portfolio/BuilderIndexSection';
import ClimaxSection from './portfolio/ClimaxSection';
import ContactFooter from './portfolio/ContactFooter';

export default function Portfolio() {
  useEffect(() => {
    let cleanupFn;

    // Defer heavy GSAP + Lenis scroll choreography so initial main-thread execution stays under 50ms
    const scheduleInit = () => {
      import('../lib/portfolio').then(({ initPortfolio }) => {
        cleanupFn = initPortfolio();
      });
    };

    if (typeof window !== 'undefined') {
      if ('requestIdleCallback' in window) {
        const id = window.requestIdleCallback(scheduleInit, { timeout: 1500 });
        return () => {
          window.cancelIdleCallback(id);
          if (cleanupFn) cleanupFn();
        };
      } else {
        const id = setTimeout(scheduleInit, 200);
        return () => {
          clearTimeout(id);
          if (cleanupFn) cleanupFn();
        };
      }
    }
  }, []);

  return (
    <>
      <PortfolioOverlays />
      <SiteHeader />
      <HeroSection />
      <AboutSection />
      <ShipsIntro />
      <ProjectReel />
      <CapabilitiesSection />
      <SelectedWorkSection />
      <BuilderIndexSection />
      <ClimaxSection />
      <ContactFooter />
    </>
  );
}
