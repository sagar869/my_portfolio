import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, 
  Smartphone, 
  Layers, 
  Server, 
  Map, 
  Radio,
  Cpu,
  Sparkles,
  Users,
  ShieldCheck
} from 'lucide-react';

const AnimatedCounter = ({ from = 0, to, duration = 1.8, decimals = 0, suffix = "" }) => {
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
      { threshold: 0.2 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, [from, to, duration]);

  return <span ref={ref}>{count.toFixed(decimals)}{suffix}</span>;
};

const SKILL_CATEGORIES = [
  {
    category: "Languages & Frameworks",
    icon: Smartphone,
    skills: ["Dart", "Flutter", "Flutter Flame", "Java (Basics)", "Kotlin (Basics)", "Swift (Basics)"]
  },
  {
    category: "Architecture & Engineering",
    icon: Layers,
    skills: ["Clean Architecture", "MVVM Pattern", "Repository Pattern", "Modular Design", "SOLID Principles", "BLoC", "Riverpod", "Provider", "GetX"]
  },
  {
    category: "AI & Local LLM Integration",
    icon: Bot,
    skills: ["Ollama (Local LLM)", "OpenAI API", "Google Gemini API", "AI Chatbots", "Prompt Engineering", "Offline LLM Workflows"]
  },
  {
    category: "Network Communication & Sockets",
    icon: Radio,
    skills: ["TCP/IP Sockets", "UDP Broadcast", "Continuous Data Stream", "Offline Data Transmission", "WebSockets", "REST APIs"]
  },
  {
    category: "Real-Time, GIS & Mapping",
    icon: Map,
    skills: ["Google Maps", "GeoServer", "MapTiler", "Custom .tif & .shp Formats", "Geofencing", "Background Tracking", "Agora SDK"]
  },
  {
    category: "Data, Storage & Backend",
    icon: Server,
    skills: ["Firebase", "Supabase", "Cloud Functions", "Firestore", "Hive NoSQL", "SQLite (sqflite)", "SharedPreferences"]
  }
];

const METRICS = [
  { value: 5, suffix: "+", label: "Years Exp.", detail: "Enterprise & Defence" },
  { value: 6, suffix: "", label: "Engineers Mentored", detail: "Code reviews & guidance" },
  { value: 20, suffix: "+", label: "Apps & Systems", detail: "Android, iOS, Web" },
  { value: 25, suffix: "%", label: "Load Time Reduction", detail: "Optimized startup time" },
];

const About = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <div className="section-badge mb-4">
          <Sparkles size={12} className="text-white" />
          <span>Professional Background</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
          Architecture, Performance & Local AI Integration
        </h2>
        <p className="text-base sm:text-lg text-[#999999] max-w-2xl font-normal leading-relaxed">
          Building high-reliability software across enterprise, defense, healthcare, fintech, analytics, and gaming domains.
        </p>
      </motion.div>

      {/* Main Grid: Narrative & Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-16">
        
        {/* Narrative Biography Card in Pure Monochrome */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 card-surface p-7 sm:p-9 relative overflow-hidden group"
        >
          {/* Subtle Monochrome Ambient White Highlight */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/[0.03] rounded-full blur-3xl pointer-events-none group-hover:bg-white/[0.05] transition-all duration-700" />

          <div className="flex items-center gap-2 mb-6 text-xs font-mono-code text-white/50 uppercase tracking-wider relative z-10">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span>Profile Summary</span>
          </div>

          <div className="space-y-4 text-base sm:text-lg text-white/90 leading-relaxed font-normal relative z-10">
            <p>
              I am a Senior Flutter Developer with 5+ years of experience engineering scalable cross-platform applications across <strong className="text-white font-medium">enterprise, defence, healthcare, eCommerce, fintech, analytics, inventory, and gaming</strong>.
            </p>
            <p className="text-[#999999] text-base leading-relaxed">
              At <strong className="text-white font-medium">Alchemy Tecchsol India</strong> (Client: <strong className="text-white font-medium">Larsen & Toubro</strong>), I develop secure, mission-critical applications for defence projects involving <strong className="text-white font-medium">DRDO</strong>—architecting real-time geospatial tracking, background services, custom offline maps (.tif/.shp), and continuous TCP/UDP socket telemetry without internet connectivity.
            </p>
            <p className="text-[#999999] text-base leading-relaxed">
              I specialize in <strong className="text-white font-medium">Clean Architecture, BLoC, Riverpod</strong>, and local LLM workflows using <strong className="text-white font-medium">Ollama</strong> alongside OpenAI and Gemini APIs. Having mentored 6 junior developers, I actively lead architecture decisions, code reviews, sprint planning, and zero-defect production releases.
            </p>
          </div>

          {/* Metric Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 mt-8 border-t border-white/[0.06] relative z-10">
            {METRICS.map((metric, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col cursor-default"
              >
                <div className="text-2xl sm:text-3xl font-bold tracking-tight font-mono-code text-white">
                  <AnimatedCounter to={metric.value} decimals={metric.value % 1 !== 0 ? 1 : 0} suffix={metric.suffix} />
                </div>
                <div className="text-xs font-medium text-white/85 mt-1">
                  {metric.label}
                </div>
                <div className="text-[11px] text-white/40 mt-0.5 hidden sm:block">
                  {metric.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pillars Stack: Technical Leadership & Core Competencies */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-5 flex flex-col gap-4"
        >
          <motion.div 
            whileHover={{ y: -3, scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="card-surface p-6 sm:p-7 cursor-default overflow-hidden relative group"
          >
            <div className="flex items-center gap-3 mb-2.5 relative z-10">
              <div className="p-2.5 rounded-xl bg-white/[0.06] text-white">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Local LLM & Cloud AI</h3>
                <p className="text-xs text-white/40 font-mono-code">Ollama, Gemini, OpenAI</p>
              </div>
            </div>
            <p className="text-sm text-[#999999] leading-relaxed relative z-10">
              Pioneering private on-device LLM integration via Ollama, structured prompt engineering, and intelligent AI chatbots for offline and enterprise systems.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -3, scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="card-surface p-6 sm:p-7 cursor-default overflow-hidden relative group"
          >
            <div className="flex items-center gap-3 mb-2.5 relative z-10">
              <div className="p-2.5 rounded-xl bg-white/[0.06] text-white">
                <Radio size={20} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Offline Socket Telemetry</h3>
                <p className="text-xs text-white/40 font-mono-code">TCP / UDP Peer-to-Peer</p>
              </div>
            </div>
            <p className="text-sm text-[#999999] leading-relaxed relative z-10">
              Implementing continuous offline data transmission over raw TCP/UDP socket connections for high-reliability operational monitoring in zero-signal environments.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -3, scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="card-surface p-6 sm:p-7 cursor-default overflow-hidden relative group"
          >
            <div className="flex items-center gap-3 mb-2.5 relative z-10">
              <div className="p-2.5 rounded-xl bg-white/[0.06] text-white">
                <Users size={20} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Technical Leadership</h3>
                <p className="text-xs text-white/40 font-mono-code">Mentored 6 Devs • Clean Arch</p>
              </div>
            </div>
            <p className="text-sm text-[#999999] leading-relaxed relative z-10">
              Owning end-to-end delivery: architecture decisions, client discussions, sprint planning, task allocation, code reviews, and production releases.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Technical Skills Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Core Technical Skills
            </h3>
            <p className="text-xs sm:text-sm text-[#999999] mt-1">
              Categorized competencies from 5+ years of production cross-platform development.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                className="card-surface p-6 cursor-default relative overflow-hidden"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-white/[0.06] text-white">
                    <Icon size={18} />
                  </div>
                  <h4 className="text-sm font-semibold text-white">
                    {cat.category}
                  </h4>
                </div>

                {/* Skills Tag Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill, sIdx) => (
                    <motion.span
                      key={sIdx}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.15 }}
                      className="text-xs px-2.5 py-1 rounded-lg transition-colors cursor-default bg-white/[0.04] text-white/70 hover:text-white hover:bg-white/[0.09]"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
