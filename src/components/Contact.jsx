import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Contact = () => {
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <section id="contact" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/5 relative bg-[#000]">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="font-dot text-xs mb-8 text-white/40 uppercase tracking-[0.4em]">CONNECT_INTERFACE</div>
          <h2 className="text-5xl md:text-8xl font-black uppercase text-white/90">GET IN TOUCH</h2>
          <p className="text-white/50 text-xl font-light mt-12 mb-12 max-w-sm leading-relaxed">
            I'm currently available for freelance projects and full-time opportunities.
          </p>

          <div className="flex flex-col gap-6 mb-12 border-l-[3px] border-white/20 pl-6 py-4 bg-gradient-to-r from-white/[0.03] to-transparent">
            <div>
              <div className="font-dot text-[10px] text-white/40 uppercase tracking-[0.3em] mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                DIRECT_COMMS // PHONE
              </div>
              <a href="tel:+918591771347" className="text-2xl md:text-3xl font-light tracking-wide text-white/90 hover:text-white transition-colors">
                +91 8591771347
              </a>
            </div>
            <div className="mt-2">
              <div className="font-dot text-[10px] text-white/40 uppercase tracking-[0.3em] mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                SECURE_LINE // EMAIL
              </div>
              <a href="mailto:sagar8692090524@gmail.com" className="text-xl md:text-2xl font-light tracking-wide text-white/90 hover:text-white transition-colors">
                sagar8692090524@gmail.com
              </a>
            </div>
          </div>

          <div className="flex gap-6 mt-4">
            <a href="https://github.com/sagar869" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/5 hover:bg-white hover:text-black transition-all flex items-center justify-center">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/sagar-singh-30a882194" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/5 hover:bg-[#0077b5] hover:border-[#0077b5] hover:text-white transition-all flex items-center justify-center">
              <Linkedin size={24} />
            </a>
            <a href="mailto:sagar8692090524@gmail.com" className="p-4 rounded-full border border-white/5 hover:bg-white hover:text-black transition-all flex items-center justify-center">
              <Mail size={24} />
            </a>
            <a href="https://wa.me/918591771347" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/5 hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-all flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.646-.062.301.15 1.264.465 2.403 1.485.888.795 1.484 1.77 1.66 2.07.174.3.019.465-.13.615-.136.135-.301.345-.451.523-.146.181-.194.301-.297.496-.098.202-.049.375.029.524.075.15.672 1.62.922 2.206.24.584.487.51.672.51.172.015.371.015.571.015.2 0 .523-.074.797-.359.273-.3 1.045-1.02 1.045-2.475s-1.07-2.865-1.219-3.075c-.149-.195-2.105-3.195-5.1-4.485-.714-.3-1.27-.48-1.704-.629-.714-.227-1.365-.195-1.88-.121-.574.091-1.767.721-2.016 1.426-.255.705-.255 1.29-.18 1.425.074.135.27.21.57.345z" />
                <path d="M12 21a9 9 0 0 1-4.353-1.116L3 21l1.162-4.524A9 9 0 1 1 12 21z" />
              </svg>
            </a>
          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass p-12 border border-white/10"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-10">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-dot text-white/40 uppercase tracking-widest px-1">USER_NAME</label>
              <input
                type="text"
                placeholder="NOTHING_SPECIFIED"
                className="bg-transparent border-b border-white/20 pb-4 outline-none focus:border-white transition-colors text-white text-lg tracking-widest placeholder:text-white/10 font-light"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-dot text-white/40 uppercase tracking-widest px-1">EMAIL_ADDRESS</label>
              <input
                type="email"
                placeholder="EMAIL@DOMAIN.COM"
                className="bg-transparent border-b border-white/20 pb-4 outline-none focus:border-white transition-colors text-white text-lg tracking-widest placeholder:text-white/10 font-light"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-dot text-white/40 uppercase tracking-widest px-1">MESSAGE_CONTENT</label>
              <textarea
                rows="4"
                placeholder="TYPE YOUR MESSAGE..."
                className="bg-transparent border-b border-white/20 pb-4 outline-none focus:border-white transition-colors text-white text-lg tracking-widest placeholder:text-white/10 font-light resize-none"
              ></textarea>
            </div>

            <button type="submit" className="flex items-center justify-between px-10 py-5 bg-white text-black font-black uppercase text-xs tracking-[0.4em] hover:invert transition-all group mt-6">
              SEND MESSAGE
              <Mail size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute top-0 right-12 w-[1px] h-full bg-white/5 pointer-events-none"></div>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-12 right-12 z-50 bg-[#111] text-white font-dot text-[10px] md:text-xs px-8 py-5 border border-white/20 uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center gap-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            Successfully Submitted
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
