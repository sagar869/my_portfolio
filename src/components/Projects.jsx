import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

const PROJECTS = [
  {
    title: "LOCATION AWARENESS & TRACKING",
    desc: "Real-time geolocation tracking system with high accuracy, background sync, and battery optimization.",
    tag: "LOCATION TRACKING",
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter", "Dart", "Flutter Map (Custom raster and vector tiles)", "Hive", "REST APIs", "WorkManager", "Geofencing", "Location Tracking", "Provider", "Notifications"],
    details: "A sophisticated location awareness platform tracing fleet operations. Engineered entirely in Flutter and Dart, it heavily utilizes Hive NoSQL for offline caching and relies on advanced WorkManager native plugins to continually push REST API telemetry to the server natively in the background without violating OS battery protections.",
    challenges: "Handling relentless battery drain and OS-forced background process termination without losing critical geolocation tracking data over long distances.",
    solutions: "Engineered a custom WorkManager implementation that periodically synced Hive/SQLite location buffers with the backend, leveraging fused location providers to drastically cut GPS battery usage while maintaining hyper-accurate Background processing."
  },
  {
    title: "MDM DOCTOR APP",
    desc: "Real-time appointment scheduling and video consultations platform for doctors and patients.",
    tag: "HEALTH TECH",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter Web", "Flutter Mobile", "Agora RTC", "Provider", "REST APIs", "Notifications", "Background Services", "Firebase", "PayPal", "Razorpay"],
    details: "A comprehensive healthcare teleconsultation ecosystem engineered across Flutter Web and Mobile platforms. I architected seamless real-time video infrastructures by deeply integrating the Agora RTC engine, handling secure encrypted data transmissions through Firebase. Cross-platform payments were rigidly built combining Razorpay and PayPal pipelines managed efficiently via global Provider-based state logic.",
    challenges: "Synchronizing real-time video feeds with sensitive patient data overlays while maintaining strict health-tech security standards.",
    solutions: "Integrated Agora RTC securely with a custom backend middleware layer, guaranteeing encrypted token exchanges and stabilizing WebRTC connections even on highly saturated low-bandwidth networks."
  },
  {
    title: "MDM PATIENTS APP",
    desc: "Comprehensive patient portal for booking appointments, managing records, and teleconsultations.",
    tag: "HEALTH TECH",
    image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter Web", "Flutter Mobile", "BLoC", "Firebase", "Provider", "REST APIs", "Notifications", "Background Services", "PayPal", "Razorpay", "Agora RTC"],
    details: "The primary consumer-facing application of the MDM medical suite. It leverages an incredibly rigorous BLoC state architecture executing safe, asynchronous REST API payment verifications. Real-time Firebase Cloud Functions and native background layers were stitched beautifully to manage instant global appointment locks alongside secure Agora-driven push notifications.",
    challenges: "Managing complex asynchronous payment states via Razorpay/PayPal and preventing overlapping appointment booking instances.",
    solutions: "Developed a highly robust BLoC state architecture combined with remote Cloud Functions to mathematically lock appointment slots instantly during checkout, entirely eliminating double-bookings."
  },
  {
    title: "MDM MENTOR APP",
    desc: "Mentorship matching platform with goal tracking and real-time video calling features.",
    tag: "EDUCATION",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter Web", "Flutter Mobile", "Agora RTC", "Provider", "REST APIs", "Notifications", "Background Services", "Firebase", "PayPal", "Razorpay"],
    details: "A parallel application within the MDM ecosystem designed specifically for professional networking and structural tracking. Developed across web and mobile using Flutter, it utilizes highly responsive Provider state streams paired tightly against Firebase Realtime Database structures for instantaneous chat functionality prior to transitioning to stable peer-to-peer Agora RTC feeds.",
    challenges: "Scaling real-time mentoring session scheduling and chat architectures without overloading the primary database with high-frequency ping responses.",
    solutions: "Decoupled the chat engine via Firebase Realtime infrastructure and Provider, ensuring lightweight, instant messaging perfectly synced alongside robust Agora video rendering."
  },
  {
    title: "CUB MCPAWS",
    desc: "Learning app for children featuring interactive games and video playback (40% session boost).",
    tag: "ED TECH",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter", "Custom Animations", "Firebase", "BLOC", "REST APIs", "Notifications"],
    details: "A highly-interactive early-education platform prototyped entirely in Flutter utilizing specialized Custom Painter logic and dynamic UI component trees. By binding robust BLoC state controllers directly bridging Firebase endpoints and REST APIs, I successfully pushed true native 60fps framerates inside interactive video environments.",
    challenges: "Achieving buttery-smooth 60fps animations for kids without causing thermal throttling on mid-range devices.",
    solutions: "Migrated complex UI animations to specialized native Flutter painting logic and optimized the BLoC render tree, unlocking native-grade accelerated rendering and significantly boosting average child session durations."
  },
  {
    title: "DONNA FOR AGENTS",
    desc: "AI-powered analytics platform designed for insurance agents to track performance.",
    tag: "AI ANALYTICS",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter", "Custom Animations", "Firebase", "BLOC", "REST APIs", "Notifications"],
    details: "An AI-powered performance telemetry dashboard engineered for on-the-go insurance agents. Leveraging advanced REST APIs and aggressive Firebase caching structures mapped securely behind BLoC matrices, this Flutter architecture natively parses massive datasets to render dynamic analytics graphs instantly on-device.",
    challenges: "Processing and normalizing massive, fragmented agent performance datasets for real-time visual analytics graphing.",
    solutions: "Implemented an aggressive BLoC caching layer to aggregate complex metrics instantly upon load, serving beautifully animated UI graphs natively without blocking the main interaction thread."
  },
  {
    title: "RANGE PLUS",
    desc: "Full-featured eCommerce app with secure payments and advanced product filtering.",
    tag: "E-COMMERCE",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter", "Custom Animations", "Firebase", "BLOC", "REST APIs", "Notifications", "PayPal"],
    details: "A massively scaled, full-featured eCommerce storefront deployed utilizing modern Flutter implementations. Driven deeply by reactive BLoC state trees, it integrates dynamic algorithmic product-filtering over custom REST API payloads, while utilizing strictly isolated client-side PayPal endpoints for highly secure checkout closures.",
    challenges: "Building a complex dynamic multi-parameter product filtering system that could scale across thousands of variations without UI stutter.",
    solutions: "Utilized advanced BLoC reactive state management on the client side, paired with highly optimized REST pagination strategies, allowing instant multi-parameter cart sorting and completely secure PayPal closures."
  },
  {
    title: "GALAXY WAR",
    desc: "Space shooting game with smooth animations and responsive controls (Flutter Flame).",
    tag: "GAMING",
    image: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter", "Flame Engine", "GetX", "Notifications", "Firebase"],
    details: "A radically optimized geometric space shooter engine constructed directly onto the Flutter Flame Engine array. Completely bypassing the standard rigid UI widget tree, I leveraged GetX state navigation logic seamlessly executing across Firebase-backed leaderboards to render hundreds of independent collision-based particle physics systems natively per frame.",
    challenges: "Managing hundreds of simultaneous active game objects and raw projectile collision calculations within a standard Flutter hierarchy.",
    solutions: "Completely bypassed the standard widget tree by anchoring the entire game logic inside the Flame Game Engine Loop natively, successfully rendering extreme particle collisions effortlessly using GetX routing."
  },
  {
    title: "QR MANAGER",
    desc: "Utility app to scan, generate, and store QR codes with various custom styling options.",
    tag: "UTILITY",
    image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter", "QR Code Scanner", "Hive"],
    details: "A purely isolated offline-first utility architecture structured flawlessly in Flutter. By intentionally eliminating server dependencies, the application interfaces primarily with the highly-optimized Hive NoSQL database protocol to execute instantaneous native read, write, and dynamic graphical QR customizations locally on the client's drive.",
    challenges: "Maintaining offline, extremely reliable high-speed data persistence across massive amounts of generated, highly-customized graphical QR outputs.",
    solutions: "Leveraged the Hive NoSQL architecture for lightning-fast local storage, ensuring near-instantaneous offline read/write operations and fully flawless QR customization retrieval without web dependencies."
  },
  {
    title: "EYE MAN",
    desc: "A feature-rich communication and navigation application for seamless user coordination.",
    tag: "NAVIGATION",
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter", "Google Maps", "Firebase(cloud, realtime database and authentication)"],
    details: "An aggressive real-time agent tracking and global coordination grid heavily embedded over native Google Maps structures. Designed in Flutter utilizing deeply synced Firebase Cloud, Realtime Database, and Authentication protocols to instantly track live coordinate markers and seamlessly cluster positional shifts globally.",
    challenges: "Maintaining absolutely accurate, real-time map marker positioning models for multiple inter-communicating clients tracking dynamically on Google Maps.",
    solutions: "Utilized Firebase Realtime Database for instantaneous coordinate synchronization combined with specialized Google Maps projection clustering to inherently prevent mapping UI clutter on heavy agent geographic overlaps."
  },
  {
    title: "HORA ASTRO",
    desc: "Detailed astrology app featuring daily predictions and Chaughadiya insights.",
    tag: "LIFESTYLE",
    image: "https://images.unsplash.com/photo-1532968961962-810cb8ce6645?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter", "Firebase(cloud, realtime database and authentication)"],
    details: "A heavily logic-driven celestial tracking schema capable of digesting enormous mathematical algorithms. Leveraging Flutter integrated completely across the Firebase server-suite (Auth, Cloud Functions, Realtime DB), it reliably translates and caches immense matrix-level timescale shifts directly into highly comprehensive graphical UI projections.",
    challenges: "Translating extreme mathematical precision and massive localized timezone shifting algorithms required for perfectly synchronized astrological charts.",
    solutions: "Engineered a specific internal custom logic matrix utilizing massive datasets securely piped through Firebase, ensuring daily predictions algorithmically aligned instantly across any global user locale shift."
  }
];



const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-32 px-6 border-t border-white/10 bg-[#050505] relative overflow-hidden">
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-12 w-[1px] h-full bg-white/5 pointer-events-none"></div>
      <div className="absolute top-0 right-12 w-[1px] h-full bg-white/5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-24">
          <div>
            <div className="font-dot text-xs mb-8 text-white/40 uppercase tracking-[0.4em]">SELECTED_WORKS</div>
            <h2 className="text-5xl md:text-7xl font-black uppercase text-white/90">PROJECTS</h2>
          </div>
          <div className="font-dot text-[10px] text-white/20 mb-4 hidden md:block">{PROJECTS.length.toString().padStart(2, '0')} ITEMS LOADED</div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="border border-white/5 overflow-hidden relative">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800'; }}
                  className="w-full h-[400px] object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 ease-in-out scale-110 group-hover:scale-100"
                />

                {/* View Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                  <div className="font-dot text-xs text-white border border-white px-6 py-2 uppercase tracking-[0.3em]">
                    View Project
                  </div>
                </div>

                <div className="absolute top-6 left-6 font-dot text-[10px] text-white border border-white/40 px-3 py-1 bg-black/50 backdrop-blur-sm uppercase tracking-[0.3em]">
                  {project.tag}
                </div>

              </div>

              <div className="mt-8 flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-black uppercase tracking-widest">{project.title}</h3>
                  <p className="text-white/50 text-sm mt-2 max-w-sm font-light">{project.desc}</p>
                </div>
                <div className="p-4 border border-white/10 group-hover:border-white/50 group-hover:bg-white group-hover:text-black transition-all">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative w-full max-w-5xl bg-[#0a0a0a] border border-white/10 overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-white/10 text-white rounded-full transition-colors"
                aria-label="Close"
              >
                <X size={24} />
              </button>

              <div className="w-full md:w-1/2 h-64 md:h-auto shrink-0 relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800'; }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6 font-dot text-[10px] text-white border border-white/40 px-3 py-1 bg-black/50 backdrop-blur-sm uppercase tracking-[0.3em]">
                  {selectedProject.tag}
                </div>
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col overflow-y-auto">
                <div className="font-dot text-xs text-white/40 mb-4 uppercase tracking-[0.4em]">PROJECT_DETAILS</div>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase text-white/90 mb-6 leading-tight">
                  {selectedProject.title}
                </h3>
                <div className="w-12 h-[2px] bg-white/20 mb-8 shrink-0"></div>
                <p className="text-white/70 text-lg leading-relaxed font-light mb-12">
                  {selectedProject.details || selectedProject.desc}
                </p>

                {/* Challenges and Solutions Render Block */}
                {selectedProject.challenges && selectedProject.solutions && (
                  <div className="flex flex-col gap-6 mb-12">
                    <div className="bg-[#111] border border-white/5 p-6 rounded-lg relative overflow-hidden transition-all hover:bg-black/50 shadow-sm shadow-red-500/10">
                      <div className="absolute top-0 left-0 w-1 h-full bg-red-500/60"></div>
                      <h4 className="font-dot text-[10px] text-white/70 uppercase tracking-[0.3em] mb-3">System Objective / Challenge</h4>
                      <p className="text-white/60 text-sm leading-relaxed">{selectedProject.challenges}</p>
                    </div>
                    <div className="bg-[#111] border border-white/5 p-6 rounded-lg relative overflow-hidden transition-all hover:bg-black/50 shadow-sm shadow-green-500/10">
                      <div className="absolute top-0 left-0 w-1 h-full bg-green-500/60"></div>
                      <h4 className="font-dot text-[10px] text-white/70 uppercase tracking-[0.3em] mb-3">Architectural Solution</h4>
                      <p className="text-white/60 text-sm leading-relaxed">{selectedProject.solutions}</p>
                    </div>
                  </div>
                )}

                {/* Technologies Stack */}
                {selectedProject.techStack && (
                  <div className="mb-12">
                    <div className="font-dot text-[10px] text-white/40 uppercase tracking-[0.3em] mb-4">TECHNOLOGIES_USED</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech, idx) => (
                        <span key={idx} className="text-xs font-bold uppercase tracking-wider text-white/70 bg-white/5 border border-white/10 px-4 py-2 rounded-sm shadow-sm backdrop-blur-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-auto pt-8 border-t border-white/10 flex flex-wrap gap-4 justify-between items-center">
                  <div className="text-sm font-dot text-white/40 uppercase tracking-widest">
                    Status: <span className="text-white/80">{selectedProject.status || "Completed"}</span>
                  </div>
                  {/* <button className="flex items-center gap-2 font-dot text-xs text-white border border-white/20 hover:border-white px-6 py-3 uppercase tracking-[0.2em] transition-all hover:bg-white hover:text-black">
                    Link Unavailable <ArrowUpRight size={16} />
                  </button> */}
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
