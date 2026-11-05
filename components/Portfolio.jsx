"use client";

import { useEffect } from 'react';
import { initPortfolio } from '../lib/portfolio';
import PortfolioOverlays from './portfolio/PortfolioOverlays';
import SiteHeader from './portfolio/SiteHeader';
import HeroSection from './portfolio/HeroSection';
import AboutSection from './portfolio/AboutSection';
import ShipsIntro from './portfolio/ShipsIntro';
import ProjectReel from './portfolio/ProjectReel';
import CapabilitiesSection from './portfolio/CapabilitiesSection';
import SelectedWorkSection from './portfolio/SelectedWorkSection';
import ExperienceSection from './portfolio/ExperienceSection';
import BuilderIndexSection from './portfolio/BuilderIndexSection';
import ClimaxSection from './portfolio/ClimaxSection';
import ContactFooter from './portfolio/ContactFooter';

export default function Portfolio() {
  useEffect(() => initPortfolio(), []);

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
      {/* <ExperienceSection /> */}
      <BuilderIndexSection />
      <ClimaxSection />
      <ContactFooter />
    </>
  );
}
