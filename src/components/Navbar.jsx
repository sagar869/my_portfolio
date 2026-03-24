import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 glass border-b border-white/10 px-6 py-4 flex justify-between items-center"
    >
      <div className="font-dot text-xl tracking-widest font-bold">
        {/* NT.VOL1 */}
      </div>
      <div className="hidden md:flex space-x-8 text-xs uppercase tracking-[0.2em]">
        <a href="#about" className="hover:text-white/60 transition-colors">About</a>
        <a href="#projects" className="hover:text-white/60 transition-colors">Projects</a>
        <a href="#experience" className="hover:text-white/60 transition-colors">Exp</a>
        <a href="#contact" className="hover:text-white/60 transition-colors">Contact</a>
      </div>
      <div className="text-[10px] uppercase border border-white/20 px-3 py-1 rounded-full">
        Available for hire
      </div>
    </motion.nav>
  );
};

export default Navbar;
