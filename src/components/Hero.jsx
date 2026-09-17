import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, ChevronDown } from 'lucide-react';

const Hero = () => {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = String(currentDate.getMonth() + 1).padStart(2, '0');
  const day = String(currentDate.getDate()).padStart(2, '0');
  const dynamicVersion = `${year}.${month}.${day}`;

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden pt-20">
      {/* Decorative center thin vertical line */}
      <div className="absolute top-0 w-[1px] h-full bg-white/5 left-1/2 -ml-[0.5px] pointer-events-none"></div>

      {/* Ambient center spotlight glow */}
      <div className="absolute w-[600px] h-[350px] bg-white/[0.03] rounded-full blur-3xl pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

      {/* Name and Title */}
      <div className="text-center z-10 relative">
        {/* <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-4 inline-flex items-center gap-2 px-3 py-1 border border-white/10 rounded-full bg-white/[0.02] text-xs font-dot tracking-[0.5em] text-white/50"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-blink"></span>
          OS 1.0 PORTFOLIO
        </motion.div> */}

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-7xl md:text-9xl font-black mb-6 flex flex-col items-center tracking-tighter"
        >
          <span className="drop-shadow-[0_0_35px_rgba(255,255,255,0.15)]">SAGAR</span>
          <span className="text-white/20 hover:text-white/30 transition-colors duration-500">SINGH</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-3 text-xs md:text-base tracking-[0.25em] text-white/70 uppercase text-center font-light"
        >
          <span>Senior Software Developer</span>
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-blink hidden sm:inline-block"></span>
          <span>FullStack & Crossplatform</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-blink hidden sm:inline-block"></span>
          <span className="text-white/60">AI Agents & Bots</span>
        </motion.div>
      </div>

      {/* Hero Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-14 flex flex-col sm:flex-row gap-5 items-center z-10"
      >
        <a
          href="#projects"
          className="group px-8 py-3.5 border border-white bg-white text-black text-xs uppercase tracking-[0.25em] font-bold hover:bg-transparent hover:text-white transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
        >
          <span>View Projects</span>
          <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </a>
        <a
          href="/Sagar_resume_28_sept.pdf"
          download="Sagar_Singh_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group px-8 py-3.5 border border-white/20 bg-black/40 backdrop-blur-sm text-white text-xs uppercase tracking-[0.25em] hover:border-white/60 hover:bg-white/5 transition-all duration-300 flex items-center gap-2"
        >
          <span>Resume.pdf</span>
          <Download size={14} className="text-white/60 group-hover:text-white transition-colors" />
        </a>
      </motion.div>

      {/* Corner indicators */}
      <div className="absolute top-28 left-6 md:left-16 font-dot text-[10px] text-white/30 uppercase tracking-[0.4em] transform -rotate-90 origin-left hidden sm:flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
        STATUS: DESIGNING
      </div>
      <div className="absolute bottom-8 left-6 md:left-12 font-dot text-[10px] text-white/40 tracking-[0.3em] uppercase bg-black/30 px-2 py-1 rounded border border-white/5">
        VER: {dynamicVersion}
      </div>
      {/* <div className="absolute bottom-8 right-6 md:right-12 font-dot text-[10px] text-white/40 tracking-[0.3em] uppercase bg-black/30 px-2 py-1 rounded border border-white/5">
        BATT: 100%
      </div> */}

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 text-white/30 hover:text-white transition-colors group z-10"
        aria-label="Scroll to About"
      >
        <span className="font-dot text-[9px] tracking-[0.3em] uppercase">SCROLL</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={14} className="text-white/40 group-hover:text-white transition-colors" />
        </motion.div>
      </a>
    </section>
  );
};

export default Hero;
