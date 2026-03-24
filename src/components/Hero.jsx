import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = String(currentDate.getMonth() + 1).padStart(2, '0');
  const day = String(currentDate.getDate()).padStart(2, '0');
  const dynamicVersion = `${year}.${month}.${day}`;

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
      {/* Decorative center thin vertical line */}
      <div className="absolute top-0 w-[1px] h-full bg-white/5 left-1/2 -ml-[0.5px] pointer-events-none"></div>
      
      {/* Name and Title */}
      <div className="text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-4 text-xs font-dot tracking-[0.5em] text-white/40"
        >
          OS 1.0 PORTFOLIO
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-7xl md:text-9xl font-black mb-6 flex flex-col items-center"
        >
          <span>SAGAR</span>
          <span className="text-white/20">SINGH</span>
        </motion.h1>
        
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1, delay: 0.5 }}
           className="flex items-center justify-center space-x-3 text-sm md:text-lg tracking-widest text-white/70 uppercase text-center"
        >
          <span>Senior Software Developer</span>
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-blink"></span>
          <span>FullStack & Crossplatform</span>
        </motion.div>

      </div>

      {/* Hero Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="mt-16 flex flex-col md:flex-row gap-6 items-center"
      >
        <a href="#projects" className="px-8 py-3.5 border border-white bg-white text-black text-xs uppercase tracking-[0.3em] font-bold hover:invert transition-all inline-block text-center">
          View Projects
        </a>
        <a href="/Sagar_resume_28_sept.pdf" download="Sagar_Singh_Resume.pdf" target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 border border-white/20 text-white text-xs uppercase tracking-[0.3em] hover:bg-white/5 transition-all inline-block text-center">
          Resume.pdf
        </a>
      </motion.div>

      {/* Corner indicators */}
      <div className="absolute top-32 left-8 md:left-24 font-dot text-[10px] text-white/20 uppercase tracking-[0.4em] transform -rotate-90 origin-left">
        STATUS: DESIGNING
      </div>
      <div className="absolute bottom-12 left-8 md:left-12 font-dot text-[10px] text-white/40 tracking-[0.4em] uppercase">
        VER: {dynamicVersion}
      </div>
      <div className="absolute bottom-12 right-8 md:right-12 font-dot text-[10px] text-white/40 tracking-[0.4em] uppercase">
        BATT: 100%
      </div>
    </section>
  );
};

export default Hero;
