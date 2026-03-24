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
    category: "FLUTTER & DART",
    items: [
      "STATE MGMT (BLOC, PROVIDER, RIVERPOD)",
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
              Code isn't just a desk job—it's an extreme sport. I approach software architecture like a high-speed race where millisecond render times, thermal efficiency, and precision state management are the only metrics that separate the winners from the pack. For 4.5+ years, I’ve treated <strong className="text-white font-bold tracking-wide">FLUTTER</strong> and advanced cloud stacks as my primary engines, launching over 20+ elite applications built to actively outmaneuver the competition.
            </p>
            <p className="text-white/50 text-base">
              Whether I'm bleeding out background GPS battery drain to zero on complex GIS systems, or crushing heavy WebRTC video buffers to maintain flawless 60fps Native UIs, I am inherently driven by the relentless chase for perfect optimization. I don't build software that just 'functions'. I engineer high-octane digital experiences designed to flat-out dominate the leaderboard.
            </p>
          </div>
          <div className="flex gap-12 mt-12 border-t border-white/5 pt-12">
            <div>
              <div className="text-3xl font-black">
                <AnimatedCounter to={4.5} decimals={1} suffix="+" />
              </div>
              <div className="text-[10px] uppercase font-dot text-white/40 tracking-widest mt-2">Years Exp</div>
            </div>
            <div>
              <div className="text-3xl font-black">
                <AnimatedCounter to={20} suffix="+" />
              </div>
              <div className="text-[10px] uppercase font-dot text-white/40 tracking-widest mt-2">Projects Delivered</div>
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
                className="group border border-white/5 p-6 hover:border-white/20 transition-all hover:bg-white/[0.02]"
              >
                <div className="text-[10px] text-white/30 font-dot mb-4 uppercase tracking-[0.2em]">
                  0{index + 1} // {skillGroup.category}
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item, iIndex) => (
                    <span
                      key={iIndex}
                      className="text-[10px] font-bold uppercase tracking-wider text-white/60 bg-white/5 px-3 py-2 border border-white/5 group-hover:border-white/10 group-hover:text-white group-hover:bg-white/10 transition-all rounded-sm"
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
