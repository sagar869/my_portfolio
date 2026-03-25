import React from 'react';
import { motion } from 'framer-motion';

const EXPERIENCE = [
  {
    company: "LARSEN & TOUBRO (L&T) - R&D",
    role: "Senior Software Developer",
    date: "2025 - PRESENT",
    desc: "Spearheading advanced Research & Development (R&D) initiatives and enterprise-grade cross-platform application architectures for one of India's largest conglomerates. Engineering massive-scale geopositioning tools and internal mobile platforms utilizing a high-performance stack of Flutter, React, Node.js, Python, and PostGIS. Designing secure intranet infrastructure, optimizing extreme asynchronous data flows, and architecting highly-complex server configurations capable of serving critical offline maps natively. Currently leading architectural R&D into Generative AI workflows, zero-downtime CI/CD pipelines, and advanced spatial telemetry."
  },
  {
    company: "MYDOCMATE",
    role: "Senior Flutter Developer",
    date: "2024 - 2025",
    desc: "Architected real-time healthcare platforms spanning Doctor, Patient, and Mentor portals. Optimized cross-platform UIs reducing app load time by 25%. Integrated complex features including Agora SDK seamlessly for real-time teleconsultations, AI chatbots, background services, and robust payment gateways like Razorpay and PayPal."
  },
  {
    company: "IT'S DIGITAL ERA",
    role: "Flutter Developer",
    date: "2023 - 2024",
    desc: "Built highly responsive and adaptive mobile user interfaces. Dramatically improved app load times and overall stability through rigorous performance benchmarking, code optimization, and refactoring legacy widgets into reusable component libraries."
  },
  {
    company: "BOPPO TECHNOLOGIES",
    role: "Flutter Developer",
    date: "2022 - 2023",
    desc: "Implemented comprehensive, secure authentication flows and robust state management utilizing modern Flutter paradigms. Designed custom dynamic animations and seamlessly integrated advanced RESTful APIs to deliver highly interactive mobile experiences."
  },
  {
    company: "MEDIATONIX",
    role: "Flutter Developer",
    date: "2021 - 2022",
    desc: "Initiated and spearheaded early-stage application development, translating foundational wireframes into working production builds. Achieved significant reductions in initial load times which translated directly to enhanced app stability and higher user engagement metrics."
  }
];

const FREELANCE = [
  {
    company: "GLOBAL CLIENTS",
    role: "Independent FullStack & App Developer",
    date: "2023 - PRESENT",
    desc: "Led end-to-end architecture and implementation of over 20+ specialized mobile applications and web solutions for an international client base. Orchestrated the full project lifecycle encompassing UI/UX design translation, scalable state management (BLoC/Provider), and complex, highly available backend architectures (Firebase/Node.js). Maintained a perfect record of robust code health and 100% on-time delivery across highly diverse industries.",
    works: [
      "Personal Portfolio Website (Interactive UI with modern React architecture)",
      "Customer Calling App (Native dial integrations and contact management)",
      "Custom Invoicing App (Automated billing and ledger generation)",
      "Specialized Utility Applications (Various multi-purpose tools)",
      "Boutique eCommerce Platforms (Agile digital storefront prototypes)"
    ]
  }
];

const EDUCATION = [
  {
    company: "TILAK MAHARASHTRA VIDYAPEETH",
    role: "Master of Computer Applications (MCA)",
    date: "2019 - 2021",
    desc: "Graduated with a CGPA of 6.93. Focused heavily on advanced software engineering principles, application architecture, and scalable system design."
  },
  {
    company: "TILAK MAHARASHTRA VIDYAPEETH",
    role: "Bachelor of Computer Applications (BCA)",
    date: "2016 - 2019",
    desc: "Graduated with a CGPA of 5.61. Established a strong foundational understanding in object-oriented programming, data structures, and foundational web technologies."
  }
];


const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/5 bg-[#0a0a0a]">
      <div className="flex flex-col md:flex-row gap-24">
        <div className="w-full md:w-1/3">
          <div className="font-dot text-xs mb-8 text-white/40 uppercase tracking-[0.4em]">CAREER_TIMELINE</div>
          <h2 className="text-5xl md:text-7xl font-black uppercase text-white/90 tracking-widest">JOURNEY</h2>
        </div>

        <div className="w-full md:w-2/3 relative pl-12">
          {/* Vertical Timeline Line */}
          <div className="absolute left-[3px] top-0 w-[1px] h-full bg-white/10 hidden md:block"></div>

          <div className="flex flex-col gap-24">
            {EXPERIENCE.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pl-12 md:pl-0 group"
              >
                {/* Elegant Timeline Dot */}
                <div className="absolute -left-[54.5px] top-[10px] hidden md:flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-black border-[2px] border-white/30 group-hover:border-white transition-all duration-500 z-10 flex items-center justify-center shadow-lg">
                    <div className="w-2 h-2 rounded-full bg-transparent group-hover:bg-white transition-all duration-500 shadow-[0_0_10px_white]"></div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-6 relative">
                  <div className="flex flex-col">
                    <div className="font-dot text-xs text-white/40 tracking-[0.4em] mb-3 uppercase group-hover:text-white/70 transition-colors">{exp.date}</div>
                    <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white/80 group-hover:text-white transition-all duration-500">
                      {exp.role}
                    </h3>
                    <div className="mt-3 text-lg md:text-2xl font-light text-white/50 tracking-wide italic">
                      {exp.company}
                    </div>
                  </div>

                  <div className="hidden md:block font-black text-white/5 text-6xl md:text-8xl select-none group-hover:text-white/10 transition-colors duration-500 -mt-2">
                    0{index + 1}
                  </div>
                </div>

                <p className="text-white/50 leading-relaxed font-light text-base md:text-lg max-w-3xl group-hover:text-white/80 transition-colors mb-24">
                  {exp.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-24 mt-48">
        <div className="w-full md:w-1/3">
          <div className="font-dot text-xs mb-8 text-white/40 uppercase tracking-[0.4em]">INDEPENDENT_WORK</div>
          <h2 className="text-5xl md:text-7xl font-black uppercase text-white/90 tracking-widest">FREELANCE</h2>
        </div>

        <div className="w-full md:w-2/3 relative pl-12">
          {/* Vertical Timeline Line */}
          <div className="absolute left-[3px] top-0 w-[1px] h-full bg-white/10 hidden md:block"></div>

          <div className="flex flex-col gap-24">
            {FREELANCE.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pl-12 md:pl-0 group"
              >
                {/* Elegant Timeline Dot */}
                <div className="absolute -left-[54.5px] top-[10px] hidden md:flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-black border-[2px] border-white/30 group-hover:border-white transition-all duration-500 z-10 flex items-center justify-center shadow-lg">
                    <div className="w-2 h-2 rounded-full bg-transparent group-hover:bg-white transition-all duration-500 shadow-[0_0_10px_white]"></div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-6 relative">
                  <div className="flex flex-col">
                    <div className="font-dot text-xs text-white/40 tracking-[0.4em] mb-3 uppercase group-hover:text-white/70 transition-colors">{exp.date}</div>
                    <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white/80 group-hover:text-white transition-all duration-500">
                      {exp.role}
                    </h3>
                    <div className="mt-3 text-lg md:text-2xl font-light text-white/50 tracking-wide italic">
                      {exp.company}
                    </div>
                  </div>

                  <div className="hidden md:block font-black text-white/5 text-6xl md:text-8xl select-none group-hover:text-white/10 transition-colors duration-500 -mt-2">
                    0{index + 1}
                  </div>
                </div>

                <p className="text-white/50 leading-relaxed font-light text-base md:text-lg max-w-3xl group-hover:text-white/80 transition-colors mb-12">
                  {exp.desc}
                </p>

                {exp.works && (
                  <div className="mb-24 pt-8 border-t border-white/10 w-full max-w-3xl">
                    <div className="font-dot text-[10px] text-white/50 uppercase tracking-[0.3em] mb-6">Notable Independent Deliveries</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {exp.works.map((work, wIdx) => (
                        <div key={wIdx} className="flex items-start gap-4">
                          <span className="text-white/20 mt-1.5 shrink-0 transition-colors group-hover:text-white/60">●</span>
                          <span className="text-white/60 text-sm md:text-base font-light group-hover:text-white/90 transition-colors">{work}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-24 mt-48">
        <div className="w-full md:w-1/3">
          <div className="font-dot text-xs mb-8 text-white/40 uppercase tracking-[0.4em]">ACADEMIC_HISTORY</div>
          <h2 className="text-5xl md:text-7xl font-black uppercase text-white/90 tracking-widest">EDUCATION</h2>
        </div>

        <div className="w-full md:w-2/3 relative pl-12">
          {/* Vertical Timeline Line */}
          <div className="absolute left-[3px] top-0 w-[1px] h-full bg-white/10 hidden md:block"></div>

          <div className="flex flex-col gap-24">
            {EDUCATION.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pl-12 md:pl-0 group"
              >
                {/* Elegant Timeline Dot */}
                <div className="absolute -left-[54.5px] top-[10px] hidden md:flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-black border-[2px] border-white/30 group-hover:border-white transition-all duration-500 z-10 flex items-center justify-center shadow-lg">
                    <div className="w-2 h-2 rounded-full bg-transparent group-hover:bg-white transition-all duration-500 shadow-[0_0_10px_white]"></div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-6 relative">
                  <div className="flex flex-col">
                    <div className="font-dot text-xs text-white/40 tracking-[0.4em] mb-3 uppercase group-hover:text-white/70 transition-colors">{edu.date}</div>
                    <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white/80 group-hover:text-white transition-all duration-500 max-w-2xl">
                      {edu.role}
                    </h3>
                    <div className="mt-3 text-lg md:text-2xl font-light text-white/50 tracking-wide italic">
                      {edu.company}
                    </div>
                  </div>

                  <div className="hidden md:block font-black text-white/5 text-6xl md:text-8xl select-none group-hover:text-white/10 transition-colors duration-500 -mt-2 shrink-0">
                    0{index + 1}
                  </div>
                </div>

                <p className="text-white/50 leading-relaxed font-light text-base md:text-lg max-w-3xl group-hover:text-white/80 transition-colors mb-24">
                  {edu.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
