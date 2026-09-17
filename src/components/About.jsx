import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const AnimatedCounter = ({ from = 0, to, duration = 2, decimals = 0, suffix = "" }) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let startTime = null;
          const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
            // Easing function for smooth deceleration (easeOutQuart)
            const easeOut = 1 - Math.pow(1 - progress, 4);
            setCount(easeOut * (to - from) + from);
            if (progress < 1) {
              window.requestAnimationFrame(animate);
            }
          };
          window.requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, [from, to, duration]);

  return <span ref={ref}>{count.toFixed(decimals)}{suffix}</span>;
};

const SKILLS = [
  {
    category: "AI, AGENTS & PROMPTING",
    items: [
      "AUTONOMOUS AI AGENTS & BOTS",
      "ADVANCED PROMPT ENGINEERING",
      "MULTI-AGENT WORKFLOWS",
      "LLM INTEGRATION (GEMINI, OPENAI, CLAUDE)",
    ]
  },
  {
    category: "FLUTTER & DART",
    items: [
      "STATE MGMT (BLOC, PROVIDER, RIVERPOD, GETX)",
      "MAPS INTEGRATION",
      "AGORA RTC ENGINE",
      "FLAME ENGINE",
      "ANIMATIONS & CUSTOM PAINTER",
      "METHOD CHANNELS",
      "WIDGET TESTING"
    ]
  },
  {
    category: "FRONTEND WEB",
    items: [
      "REACT",
      "JAVASCRIPT",
      "FLUTTER WEB",
      "RESPONSIVE UI"
    ]
  },
  {
    category: "BACKEND & CLOUD",
    items: [
      "NODE.JS",
      "PYTHON",
      "SQL",
      "NOSQL",
      "FIREBASE",
      "SUPABASE",
      "REST APIS",
      "DOCKER",
      "CI/CD"
    ]
  },
  {
    category: "GIS & ADVANCED TECH",
    items: [
      "GEO SERVER",
      "POSTGIS",
      "MAPTILER",
      "SPATIAL DATA ANALYSIS",
      "GENERATIVE AI",
      "GIT / VERSION CONTROL"
    ]
  }
];


const About = () => {
  return (
    <section id="about" className="relative py-32 px-6 max-w-7xl mx-auto border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="font-dot text-xs mb-8 text-white/40 uppercase tracking-[0.4em]">
            PROFILE_INFO
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-10 uppercase leading-tight tracking-tight">
            ENGINEERING AT <br />
            <span className="text-white/20">THE ABSOLUTE EDGE</span>
          </h2>
          <div className="flex flex-col gap-6 text-lg text-white/70 leading-relaxed font-light mb-12 max-w-xl">
            <p>
              Code isn't just a desk job—it's an extreme sport. I approach software architecture like a high-speed race where millisecond render times, thermal efficiency, and precision state management are the only metrics that separate the winners from the pack. For 5+ years, I’ve treated <strong className="text-white font-bold tracking-wide">FLUTTER</strong>, advanced cloud stacks, and modern <strong className="text-white font-bold tracking-wide">AI AGENTS & BOTS</strong> as my primary engines, launching over 20+ elite applications built to actively outmaneuver the competition.
            </p>
            <p className="text-white/50 text-base">
              Whether I'm bleeding out background GPS battery drain to zero on complex GIS systems, orchestrating autonomous AI agent workflows, prompt chains, and intelligent bots, or crushing heavy WebRTC video buffers to maintain flawless 60fps Native UIs, I am inherently driven by the relentless chase for perfect optimization. I don't build software that just 'functions'. I engineer high-octane digital experiences designed to flat-out dominate the leaderboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 mt-12 border-t border-white/10 pt-10">
            <div className="glass-card px-6 py-4 rounded-sm border border-white/10 min-w-[140px]">
              <div className="text-3xl md:text-4xl font-black tracking-tight text-white">
                <AnimatedCounter to={5} decimals={0} suffix="+" />
              </div>
              <div className="text-[10px] uppercase font-dot text-white/50 tracking-[0.2em] mt-1.5 flex items-center gap-1.5">
                <span className="w-1 h-1 bg-white/40"></span>
                Years Exp
              </div>
            </div>
            <div className="glass-card px-6 py-4 rounded-sm border border-white/10 min-w-[160px]">
              <div className="text-3xl md:text-4xl font-black tracking-tight text-white">
                <AnimatedCounter to={20} decimals={0} suffix="+" />
              </div>
              <div className="text-[10px] uppercase font-dot text-white/50 tracking-[0.2em] mt-1.5 flex items-center gap-1.5">
                <span className="w-1 h-1 bg-white/40"></span>
                Projects Delivered
              </div>
            </div>
          </div>
        </motion.div>


        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="font-dot text-xs mb-8 text-white/40 uppercase tracking-[0.4em]">
            OS_CAPABILITIES
          </div>
          <div className="grid grid-cols-1 gap-4">
            {SKILLS.map((skillGroup, index) => (
              <div
                key={index}
                className="group relative glass-card p-6 border border-white/10 hover:border-white/30 transition-all duration-300 rounded-sm"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="text-[10px] text-white/40 font-dot uppercase tracking-[0.2em] group-hover:text-white/70 transition-colors">
                    0{index + 1} // {skillGroup.category}
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-white transition-colors"></div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item, iIndex) => (
                    <span
                      key={iIndex}
                      className="text-[10px] font-medium uppercase tracking-wider text-white/70 bg-white/[0.04] px-3 py-1.5 border border-white/10 group-hover:border-white/20 group-hover:text-white group-hover:bg-white/[0.08] transition-all rounded-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-white/5 hidden md:block pointer-events-none"></div>
    </section>
  );
};

export default About;
