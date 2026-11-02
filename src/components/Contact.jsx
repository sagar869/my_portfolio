import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Github,
  Linkedin,
  MessageSquare,
  Sparkles
} from 'lucide-react';

const Contact = () => {
  const [copiedType, setCopiedType] = useState(null);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl card-surface p-8 sm:p-12 md:p-16"
      >
        {/* Soft Pure Monochrome Ambient Light */}
        <div className="absolute top-0 right-0 w-[500px] h-[350px] bg-white/[0.04] blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[250px] bg-white/[0.02] blur-[100px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Left Column: Heading & Human Message in Pure B&W */}
          <div className="lg:col-span-7">
            <div className="section-badge mb-6">
              <Sparkles size={12} className="text-white" />
              <span>Let's Connect</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.08]">
              Have an idea or a project in mind? Let's talk.
            </h2>

            <p className="text-base sm:text-lg text-[#999999] max-w-xl font-normal leading-relaxed mb-8">
              Whether you need senior architecture leadership for a cross-platform mobile suite, custom GIS infrastructure, or autonomous AI agents built with care, my inbox is always open. Let’s collaborate and build something remarkable.
            </p>

            {/* Direct CTA Buttons in B&W */}
            <div className="flex flex-wrap items-center gap-3.5">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:sagar8692090524@gmail.com"
                className="btn-primary cursor-pointer"
              >
                <Mail size={16} />
                <span>Say Hello Directly</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/918591771347"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary cursor-pointer"
              >
                <MessageSquare size={16} className="text-white" />
                <span>WhatsApp Message</span>
                <ArrowUpRight size={14} className="text-white/50" />
              </motion.a>
            </div>
          </div>

          {/* Right Column: Direct Comms Cards & Socials */}
          <div className="lg:col-span-5 space-y-3.5">

            {/* Email Contact Card */}
            <motion.div
              whileHover={{ y: -2 }}
              className="p-5 rounded-2xl bg-white/[0.04] transition-colors hover:bg-white/[0.07]"
            >
              <div className="flex items-center justify-between text-xs font-mono-code text-white/50 mb-2">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  Direct Email
                </span>
                <button
                  onClick={() => handleCopy("sagar8692090524@gmail.com", "email")}
                  className="p-1 hover:text-white transition-colors cursor-pointer text-white/40"
                  aria-label="Copy Email"
                >
                  {copiedType === "email" ? (
                    <span className="inline-flex items-center gap-1 text-[11px] text-white font-mono-code">
                      <Check size={12} /> Copied
                    </span>
                  ) : (
                    <Copy size={13} />
                  )}
                </button>
              </div>

              <a
                href="mailto:sagar8692090524@gmail.com"
                className="text-sm sm:text-base font-semibold text-white hover:text-white/80 transition-colors flex items-center justify-between group break-all"
              >
                <span>sagar8692090524@gmail.com</span>
                <ArrowUpRight size={16} className="text-white/30 group-hover:text-white transition-colors shrink-0 ml-2" />
              </a>
            </motion.div>

            {/* Phone Contact Card */}
            <motion.div
              whileHover={{ y: -2 }}
              className="p-5 rounded-2xl bg-white/[0.04] transition-colors hover:bg-white/[0.07]"
            >
              <div className="flex items-center justify-between text-xs font-mono-code text-white/50 mb-2">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  Direct Call / Phone
                </span>
                <button
                  onClick={() => handleCopy("+918591771347", "phone")}
                  className="p-1 hover:text-white transition-colors cursor-pointer text-white/40"
                  aria-label="Copy Phone Number"
                >
                  {copiedType === "phone" ? (
                    <span className="inline-flex items-center gap-1 text-[11px] text-white font-mono-code">
                      <Check size={12} /> Copied
                    </span>
                  ) : (
                    <Copy size={13} />
                  )}
                </button>
              </div>

              <a
                href="tel:+918591771347"
                className="text-sm sm:text-base font-semibold text-white hover:text-white/80 transition-colors flex items-center justify-between group"
              >
                <span>+91 8591771347</span>
                <ArrowUpRight size={16} className="text-white/30 group-hover:text-white transition-colors shrink-0" />
              </a>
            </motion.div>

            {/* Social Links Row in Pure Monochrome */}
            <div className="pt-1 flex items-center gap-2.5">
              <motion.a
                whileHover={{ y: -2, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                href="https://github.com/sagar869"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-3.5 rounded-2xl bg-white/[0.04] transition-all flex items-center justify-center gap-2 text-xs font-medium text-white/80 hover:text-white cursor-pointer"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
                <span>GitHub</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                href="https://www.linkedin.com/in/sagar-singh-30a882194"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-3.5 rounded-2xl bg-white/[0.04] transition-all flex items-center justify-center gap-2 text-xs font-medium text-white/80 hover:text-white cursor-pointer"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/918591771347"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-3.5 rounded-2xl bg-white/[0.04] transition-all flex items-center justify-center gap-2 text-xs font-medium text-white/80 hover:text-white cursor-pointer"
                aria-label="WhatsApp"
              >
                <MessageSquare size={16} />
                <span>WhatsApp</span>
              </motion.a>
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
