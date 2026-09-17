import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Copy, Check, Phone, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  const [copiedType, setCopiedType] = useState(null);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <section id="contact" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/5 relative bg-[#000]">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent"></div>

      <div className="grid grid-cols-1 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="font-dot text-xs mb-8 text-white/40 uppercase tracking-[0.4em]">CONNECT_INTERFACE</div>
          <h2 className="text-5xl md:text-8xl font-black uppercase text-white/95 tracking-tight">GET IN TOUCH</h2>
          <p className="text-white/50 text-lg md:text-xl font-light mt-8 mb-12 max-w-lg leading-relaxed">
            I'm currently available for freelance projects and full-time opportunities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mb-12">
            {/* Phone Card */}
            <div className="glass-card p-6 rounded-sm border border-white/10 relative group hover:border-white/25 transition-all duration-300">
              <div className="font-dot text-[10px] text-white/40 uppercase tracking-[0.3em] mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  DIRECT_COMMS // PHONE
                </span>
                <button
                  onClick={() => handleCopy("+918591771347", "phone")}
                  className="text-white/40 hover:text-white transition-colors p-1"
                  title="Copy Phone Number"
                  aria-label="Copy Phone Number"
                >
                  {copiedType === "phone" ? (
                    <span className="flex items-center gap-1 text-[9px] text-emerald-400 font-dot">
                      <Check size={12} /> COPIED
                    </span>
                  ) : (
                    <Copy size={13} />
                  )}
                </button>
              </div>
              <a 
                href="tel:+918591771347" 
                className="text-xl md:text-2xl font-light tracking-wider text-white/90 group-hover:text-white transition-colors flex items-center justify-between"
              >
                <span>+91 8591771347</span>
                <ArrowUpRight size={18} className="text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>

            {/* Email Card */}
            <div className="glass-card p-6 rounded-sm border border-white/10 relative group hover:border-white/25 transition-all duration-300">
              <div className="font-dot text-[10px] text-white/40 uppercase tracking-[0.3em] mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse"></span>
                  SECURE_LINE // EMAIL
                </span>
                <button
                  onClick={() => handleCopy("sagar8692090524@gmail.com", "email")}
                  className="text-white/40 hover:text-white transition-colors p-1"
                  title="Copy Email Address"
                  aria-label="Copy Email Address"
                >
                  {copiedType === "email" ? (
                    <span className="flex items-center gap-1 text-[9px] text-sky-400 font-dot">
                      <Check size={12} /> COPIED
                    </span>
                  ) : (
                    <Copy size={13} />
                  )}
                </button>
              </div>
              <a 
                href="mailto:sagar8692090524@gmail.com" 
                className="text-lg md:text-xl font-light tracking-wide text-white/90 group-hover:text-white transition-colors flex items-center justify-between break-all"
              >
                <span>sagar8692090524@gmail.com</span>
                <ArrowUpRight size={18} className="text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2" />
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap gap-4 mt-4">
            <a 
              href="https://github.com/sagar869" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-4 rounded-full border border-white/10 bg-white/[0.02] hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center hover:scale-105 shadow-sm"
              aria-label="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/sagar-singh-30a882194" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-4 rounded-full border border-white/10 bg-white/[0.02] hover:bg-[#0077b5] hover:border-[#0077b5] hover:text-white transition-all duration-300 flex items-center justify-center hover:scale-105 shadow-sm"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="mailto:sagar8692090524@gmail.com" 
              className="p-4 rounded-full border border-white/10 bg-white/[0.02] hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center hover:scale-105 shadow-sm"
              aria-label="Send Email"
            >
              <Mail size={20} />
            </a>
            <a 
              href="https://wa.me/918591771347" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-4 rounded-full border border-white/10 bg-white/[0.02] hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-all duration-300 flex items-center justify-center hover:scale-105 shadow-sm"
              aria-label="WhatsApp Message"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.646-.062.301.15 1.264.465 2.403 1.485.888.795 1.484 1.77 1.66 2.07.174.3.019.465-.13.615-.136.135-.301.345-.451.523-.146.181-.194.301-.297.496-.098.202-.049.375.029.524.075.15.672 1.62.922 2.206.24.584.487.51.672.51.172.015.371.015.571.015.2 0 .523-.074.797-.359.273-.3 1.045-1.02 1.045-2.475s-1.07-2.865-1.219-3.075c-.149-.195-2.105-3.195-5.1-4.485-.714-.3-1.27-.48-1.704-.629-.714-.227-1.365-.195-1.88-.121-.574.091-1.767.721-2.016 1.426-.255.705-.255 1.29-.18 1.425.074.135.27.21.57.345z" />
                <path d="M12 21a9 9 0 0 1-4.353-1.116L3 21l1.162-4.524A9 9 0 1 1 12 21z" />
              </svg>
            </a>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
