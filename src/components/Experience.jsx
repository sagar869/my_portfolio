import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Sparkles, Building2, CheckCircle2, ShieldCheck, Users } from 'lucide-react';

const EXPERIENCE = [
  {
    company: "Alchemy Tecchsol India Pvt. Ltd. | Client: Larsen & Toubro",
    location: "Powai, Mumbai",
    role: "Flutter Developer",
    date: "Oct 2025 — Present",
    current: true,
    desc: "Developing secure, mission-critical cross-platform applications for a defence-focused project involving DRDO, using Flutter across Android, iOS, and Web.",
    achievements: [
      "Engineering geospatial capabilities, including real-time location tracking, geofencing, and complex map integrations for field operations.",
      "Implementing background location services and real-time data synchronization to support operational monitoring and reliability.",
      "Improving application responsiveness through state-management and rendering optimizations, including reducing application startup time.",
      "Taking ownership of technical implementation decisions, contributing to architecture discussions, reviewing code, and mentoring junior developers to promote Clean Architecture and maintainable code.",
      "Collaborating with stakeholders on requirements, planning sprint work, and coordinating task execution through delivery and production release activities."
    ]
  },
  {
    company: "MyDocMate",
    location: "Navi Mumbai",
    role: "Flutter Developer",
    date: "Mar 2024 — Sep 2025",
    current: false,
    desc: "Developed and optimized cross-platform application experiences for Android, iOS, and Web across healthcare and mentorship ecosystems.",
    achievements: [
      "Contributed to a reported 25% reduction in app load time through profiling and rendering optimizations.",
      "Integrated REST APIs and third-party SDKs, improving feature delivery efficiency by a reported 15% per sprint.",
      "Mentored 3 junior developers through code reviews, debugging support, technical guidance, and implementation feedback.",
      "Integrated AI chatbot capabilities and Agora SDK for real-time voice and video communication; worked with cloud AI services and local LLM integration workflows.",
      "Implemented multilingual support, contributing to a reported 20% increase in user engagement, and participated in sprint planning and Agile ceremonies."
    ]
  },
  {
    company: "It’s Digital Era Marketing Solutions",
    location: "Mumbai",
    role: "Flutter Developer",
    date: "Aug 2023 — Mar 2024",
    current: false,
    desc: "Built responsive Flutter interfaces and delivered application features across multiple devices and screen sizes.",
    achievements: [
      "Investigated performance and stability issues through benchmarking, debugging, and optimization.",
      "Developed multilingual application experiences and collaborated with team members on code reviews and engineering standards."
    ]
  },
  {
    company: "Boppo Technologies",
    location: "Mumbai",
    role: "Flutter Developer",
    date: "Sep 2022 — Jun 2023",
    current: false,
    desc: "Developed Flutter application features, including secure authentication, reactive state management, and REST API integrations.",
    achievements: [
      "Implemented real-time data updates, custom animations, and UI improvements to strengthen application usability.",
      "Worked with cross-functional teammates and supported junior developers with Flutter implementation practices."
    ]
  },
  {
    company: "Mediatonix",
    location: "Mumbai",
    role: "Flutter Developer",
    date: "Nov 2021 — Aug 2022",
    current: false,
    desc: "Contributed to end-to-end Flutter application development, focusing on responsive interfaces, performance, and reliable feature delivery.",
    achievements: [
      "Worked with UI/UX designers and participated in client discussions to translate requirements into technical deliverables."
    ]
  }
];

const LEADERSHIP_POINTS = [
  "Owned application delivery across the development lifecycle, from requirement clarification and technical planning through implementation, release coordination, and production deployment.",
  "Evaluated technical approaches and contributed to architecture decisions focused on scalability, maintainability, performance, and code quality.",
  "Mentored 6 junior developers, facilitated code reviews, and provided hands-on guidance on Flutter practices, debugging, and implementation quality.",
  "Participated in client and stakeholder discussions, translated business requirements into development tasks, and supported sprint planning and task allocation."
];

const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Tilak Maharashtra Vidyapeeth",
    date: "Aug 2019 — May 2021",
    location: "Navi Mumbai, India"
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Tilak Maharashtra Vidyapeeth",
    date: "Aug 2016 — May 2019",
    location: "Navi Mumbai, India"
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <div className="section-badge mb-4">
          <Briefcase size={12} className="text-white" />
          <span>Work History</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
          Professional Experience
        </h2>
        <p className="text-base sm:text-lg text-[#999999] max-w-2xl font-normal leading-relaxed">
          5+ years of verified software engineering across defense, healthcare, and commercial platforms.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Corporate Experience */}
        <div className="lg:col-span-8 space-y-4">
          <div className="text-xs font-mono-code uppercase tracking-wider text-white/50 mb-3 flex items-center gap-2">
            <Building2 size={14} className="text-white/40" />
            <span>Employment Timeline</span>
          </div>

          <div className="space-y-4">
            {EXPERIENCE.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="card-surface p-6 sm:p-7 group cursor-default"
              >
                {/* Role Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-white transition-colors">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse-dot" />
                      )}
                    </div>
                    <div className="text-sm font-medium text-white/80 mt-0.5">
                      {exp.company}
                    </div>
                    <div className="text-xs text-white/40 mt-0.5">
                      {exp.location}
                    </div>
                  </div>

                  <span className="text-xs font-mono-code font-medium text-white/70 bg-white/[0.06] px-3 py-1 rounded-full self-start sm:self-auto group-hover:bg-white/[0.1] transition-colors">
                    {exp.date}
                  </span>
                </div>

                {/* Summary Description */}
                <p className="text-sm text-[#999999] leading-relaxed mb-4">
                  {exp.desc}
                </p>

                {/* Bullet Achievements */}
                {exp.achievements && (
                  <div className="space-y-2 pt-3 border-t border-white/[0.06]">
                    {exp.achievements.map((item, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80 leading-relaxed">
                        <CheckCircle2 size={14} className="text-white shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Technical Leadership & Education */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Technical Leadership & Delivery Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-xs font-mono-code uppercase tracking-wider text-white/50 mb-3 flex items-center gap-2">
              <Users size={14} className="text-white/40" />
              <span>Leadership & Delivery</span>
            </div>

            <motion.div 
              whileHover={{ y: -3 }}
              className="card-surface p-6 cursor-default"
            >
              <h3 className="text-base font-bold text-white mb-2">
                Technical Ownership
              </h3>

              <div className="text-xs font-medium text-white/60 mb-4">
                Architecture, Code Reviews & Mentorship
              </div>

              <div className="space-y-3">
                {LEADERSHIP_POINTS.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white/[0.03] text-xs text-white/80 leading-relaxed flex items-start gap-2.5"
                  >
                    <CheckCircle2 size={13} className="text-white shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Academic History Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="text-xs font-mono-code uppercase tracking-wider text-white/50 mb-3 flex items-center gap-2">
              <GraduationCap size={14} className="text-white/40" />
              <span>Education</span>
            </div>

            <div className="space-y-3">
              {EDUCATION.map((edu, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ y: -3 }}
                  className="card-surface p-5 cursor-default"
                >
                  <div className="flex items-center justify-between text-xs font-mono-code text-white/50 mb-1">
                    <span>{edu.date}</span>
                    <span className="text-white/70">{edu.location}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white leading-snug">
                    {edu.degree}
                  </h4>
                  <div className="text-xs text-white/60 mt-0.5">
                    {edu.institution}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
