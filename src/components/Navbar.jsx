import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-center px-4 sm:px-6 pt-5 pb-2 pointer-events-none transition-all duration-300">
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto w-full max-w-4xl rounded-full px-5 py-3 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'glass-nav shadow-[0_15px_35px_rgba(0,0,0,0.85)]'
            : 'bg-[#0E0E0E]/80 backdrop-blur-md'
        }`}
      >
        {/* Brand / Logo in Pure Monochrome */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white hover:text-white/80 transition-colors"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span className="font-semibold text-white group-hover:text-white/80 transition-colors tracking-tight">
            Sagar Singh
          </span>
          <span className="hidden sm:inline-block text-[11px] font-mono-code text-white/40 ml-1">
            Senior SWE
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 bg-white/[0.04] rounded-full px-1.5 py-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[13px] font-medium text-white/60 hover:text-white hover:bg-white/10 px-4 py-1.5 rounded-full transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Action / Status Badge */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-2 text-[11px] font-medium text-white/80 bg-white/[0.06] px-3.5 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span>Available for Hire</span>
          </div>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="text-xs font-semibold px-4 py-2 rounded-full bg-white text-black hover:bg-white/90 transition-all flex items-center gap-1 shadow-sm cursor-pointer"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={13} />
          </motion.a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-white/80 hover:text-white transition-colors rounded-full hover:bg-white/5"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto absolute top-20 left-4 right-4 max-w-4xl mx-auto glass-nav rounded-2xl p-5 flex flex-col gap-2.5 shadow-2xl md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-white/80 hover:text-white hover:bg-white/5 px-4 py-2.5 rounded-xl transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ArrowUpRight size={14} className="text-white/40" />
              </a>
            ))}

            <div className="pt-3 mt-1 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] text-white/70">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                Available for opportunities
              </div>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-semibold px-4 py-2 rounded-full bg-white text-black"
              >
                Get in touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
