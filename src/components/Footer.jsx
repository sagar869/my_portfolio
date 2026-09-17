import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-14 px-6 border-t border-white/10 bg-black/90 z-10 w-full relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="font-dot text-[10px] text-white/40 tracking-[0.4em] uppercase text-center md:text-left">
          &copy; 2026 SAGAR SINGH / PORTFOLIO OS 1.0
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 text-[10px] font-dot text-white/40 tracking-[0.3em] uppercase">
          <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
          <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-default">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            STATUS: OK
          </span>
          <a href="https://github.com/sagar869" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">SOURCE</a>
          <button 
            onClick={scrollToTop} 
            className="flex items-center gap-1 text-white/60 hover:text-white border border-white/15 px-2.5 py-1 rounded-sm hover:border-white/40 transition-colors"
            aria-label="Back to Top"
          >
            TOP <ArrowUp size={12} />
          </button>
        </div>

        <div className="text-[10px] font-dot text-white/50 uppercase tracking-[0.3em] flex items-center justify-center gap-2">
          MADE WITH 
          <motion.span 
            animate={{ scale: [1, 1.3, 1] }} 
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            className="text-red-500 text-xs drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] inline-block"
          >
            ❤️
          </motion.span> 
          BY SAGAR
        </div>
      </div>
    </footer>
  );
};

export default Footer;
