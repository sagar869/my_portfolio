import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-black z-10 w-full">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="font-dot text-[10px] text-white/40 tracking-[0.5em] uppercase">
          &copy; 2026 SAGAR SINGH / PORTFOLIO OS 1.0
        </div>


        <div className="flex gap-12 text-[10px] font-dot text-white/40 tracking-[0.3em] uppercase">
          <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
          <a href="#" className="hover:text-white transition-colors">STATUS: OK</a>
          <a href="#" className="hover:text-white transition-colors">SOURCE</a>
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
