import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, ChevronDown, MapPin, Sparkles } from 'lucide-react';
import HeroProgrammingScene from './HeroProgrammingScene';

const TECH_PILLS = [
  'Flutter & Dart',
  'Local LLM & Ollama',
  'Clean Architecture & BLoC',
  'Offline TCP / UDP Sockets',
  'Geospatial & Defense Systems',
];

const Hero = () => {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center items-center px-4 sm:px-6 pt-32 pb-16 overflow-hidden w-full">
      
      {/* Atmospheric Pure Monochrome Ambient Glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-white/[0.035] rounded-full blur-[140px] pointer-events-none"
      />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* Eyebrow Pill in Pure Monochrome */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.05] backdrop-blur-md text-xs font-mono-code text-white/80 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-dot" />
            <span className="text-white">Senior Flutter Developer</span>
            <span className="text-white/20">•</span>
            <span className="text-white/70">AI & Local LLM Integration</span>
            <span className="text-white/20">•</span>
            <span className="flex items-center gap-1 text-white/60">
              <MapPin size={11} className="text-white/80" /> Mumbai, India
            </span>
          </div>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.06] mb-5"
        >
          SAGAR{' '}
          <span className="text-gradient">SINGH.</span>
        </motion.h1>

        {/* Subtitle / Professional Summary from Resume */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg md:text-xl text-[#999999] max-w-2xl font-normal leading-relaxed mb-4"
        >
          Senior Flutter Developer with <strong className="text-white font-medium">5+ years of experience</strong> building cross-platform solutions across defence (L&T, DRDO), enterprise, and healthcare. Specializing in Clean Architecture, BLoC, and <strong className="text-white font-medium">local LLM workflows with Ollama</strong>.
        </motion.p>

        {/* CTA Button Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto my-3"
        >
          <motion.a 
            href="#projects" 
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary w-full sm:w-auto cursor-pointer"
          >
            <span>Explore Systems</span>
            <ArrowDownRight size={16} />
          </motion.a>

          <motion.a
            href="/sagar_resume_11126.pdf"
            download="Sagar_Singh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="btn-secondary w-full sm:w-auto cursor-pointer"
          >
            <Download size={15} className="text-white/80" />
            <span>Download Resume</span>
          </motion.a>
        </motion.div>

        {/* Clean, Generous Programmer Showcase & Sudoku Game */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mt-2"
        >
          <HeroProgrammingScene />
        </motion.div>

        {/* Pure Monochrome Expertise Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 pt-4 flex flex-wrap items-center justify-center gap-2 max-w-2xl"
        >
          <span className="text-xs font-mono-code text-white/40 uppercase tracking-wider mr-2 flex items-center gap-1.5">
            <Sparkles size={12} className="text-white/60" />
            Core Focus:
          </span>
          {TECH_PILLS.map((pill, idx) => (
            <motion.span
              key={idx}
              whileHover={{ y: -2, backgroundColor: 'rgba(255, 255, 255, 0.12)' }}
              transition={{ duration: 0.2 }}
              className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/[0.04] text-white/70 hover:text-white transition-all cursor-default"
            >
              {pill}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Floating Bottom Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors cursor-pointer group"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] font-mono-code uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={15} />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default Hero;
