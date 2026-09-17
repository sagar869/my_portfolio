import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 glass border-b border-white/10 px-6 py-4 flex justify-between items-center transition-all"
    >
      <a href="#" className="font-dot text-xl tracking-widest font-bold hover:text-white/80 transition-colors flex items-center gap-2">
        <span className="w-2 h-2 rounded-none bg-white animate-pulse"></span>
        SAGAR SINGH
      </a>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex space-x-8 text-xs uppercase tracking-[0.25em]">
        <a href="#about" className="text-white/70 hover:text-white transition-colors relative py-1 group">
          About
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
        </a>
        <a href="#projects" className="text-white/70 hover:text-white transition-colors relative py-1 group">
          Projects
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
        </a>
        <a href="#experience" className="text-white/70 hover:text-white transition-colors relative py-1 group">
          Exp
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
        </a>
        <a href="#contact" className="text-white/70 hover:text-white transition-colors relative py-1 group">
          Contact
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
        </a>
      </div>

      {/* Available for hire Pill */}
      <div className="hidden sm:flex items-center gap-2 text-[10px] uppercase font-dot border border-white/20 px-3.5 py-1.5 rounded-full bg-white/[0.03] backdrop-blur-sm tracking-wider">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        Available for hire
      </div>

      {/* Mobile Menu Button */}
      <button 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
        aria-label="Toggle Menu"
      >
        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full glass border-b border-white/10 p-6 flex flex-col gap-5 md:hidden shadow-2xl"
          >
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs uppercase tracking-[0.25em] text-white/80 hover:text-white py-1"
            >
              About
            </a>
            <a 
              href="#projects" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs uppercase tracking-[0.25em] text-white/80 hover:text-white py-1"
            >
              Projects
            </a>
            <a 
              href="#experience" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs uppercase tracking-[0.25em] text-white/80 hover:text-white py-1"
            >
              Exp
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs uppercase tracking-[0.25em] text-white/80 hover:text-white py-1"
            >
              Contact
            </a>
            <div className="pt-2 border-t border-white/10 flex items-center gap-2 text-[10px] uppercase font-dot text-white/70">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for hire
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
