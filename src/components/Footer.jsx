import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 sm:px-6 bg-[#070709] text-[#9494A0] relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Left: Brand / Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs">
          <span className="font-semibold text-white/90">Sagar Singh</span>
          <span className="hidden sm:inline-block text-white/20">•</span>
          <span>© {currentYear} All rights reserved.</span>
        </div>

        {/* Center: System Status Indicator */}
        <div className="flex items-center gap-6 text-xs font-mono-code">
          <span className="flex items-center gap-2 text-white/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Systems Operational
          </span>
          {/* <a
            href="https://github.com/sagar869"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/50 hover:text-white transition-colors"
          >
            Source
          </a> */}
        </div>

        {/* Right: Back to top button */}
        <div className="flex items-center gap-4">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs font-medium text-white/70 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] px-3.5 py-1.5 rounded-full transition-all cursor-pointer"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
