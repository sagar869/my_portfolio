import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from 'lucide-react';

const PROJECTS = [
  {
    title: "LOCATION AWARENESS & TRACKING",
    realTitle: "AegisTrack (L&T)",
    logo: "/las/icon.webp",
    desc: "Real-time geolocation tracking system with high accuracy, background sync, and battery optimization.",
    tag: "GEOGRAPHIC INFORMATION SYSTEM",
    status: "Enterprise R&D",
    image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?auto=format&fit=crop&q=80&w=1600",
    screenshots: [
      "/las/screen_1.webp",
      "/las/screen_2.webp",
      "/las/screen_3.webp",
      "/las/screen_4.webp"
    ],
    techStack: ["Flutter", "Dart", "Flutter Map (Custom raster and vector tiles)", "Hive", "REST APIs", "WorkManager", "Geofencing", "Location Tracking", "Provider", "Notifications"],
    details: "A sophisticated location awareness platform tracing fleet operations. Engineered entirely in Flutter and Dart, it heavily utilizes Hive NoSQL for offline caching and relies on advanced WorkManager native plugins to continually push REST API telemetry to the server natively in the background without violating OS battery protections.",
    challenges: "Handling relentless battery drain and OS-forced background process termination without losing critical geolocation tracking data over long distances.",
    solutions: "Engineered a custom WorkManager implementation that periodically synced Hive/SQLite location buffers with the backend, leveraging fused location providers to drastically cut GPS battery usage while maintaining hyper-accurate Background processing."
  },
  {
    title: "MDM DOCTOR APP",
    realTitle: "Mydocmate Doctor App",
    logo: "/mdm_doc/icon.webp",
    appStore: "https://apps.apple.com/in/app/mydocmate-doctor/id6443481755",
    playStore: "https://play.google.com/store/apps/details?id=com.mydocmate.doctor_b2c&hl=en",
    link: "https://apps.apple.com/in/app/mydocmate-doctor/id6443481755",
    screenshots: [
      "/mdm_doc/screen_1.webp",
      "/mdm_doc/screen_2.webp",
      "/mdm_doc/screen_3.webp",
      "/mdm_doc/screen_4.webp",
      "/mdm_doc/screen_5.webp"
    ],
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
    realTitle: "Mydocmate Patient App",
    logo: "/mdm_patient/icon.webp",
    appStore: "https://apps.apple.com/in/app/mydocmate-patient/id6443452863",
    link: "https://apps.apple.com/in/app/mydocmate-patient/id6443452863",
    screenshots: [
      "/mdm_patient/screen_1.webp",
      "/mdm_patient/screen_2.webp",
      "/mdm_patient/screen_3.webp",
      "/mdm_patient/screen_4.webp",
      "/mdm_patient/screen_5.webp"
    ],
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
    realTitle: "Mydocmate Mentor App",
    logo: "/mdm_mentor/icon.webp",
    appStore: "https://apps.apple.com/in/app/mydocmate-mentor/id6469685812",
    link: "https://apps.apple.com/in/app/mydocmate-mentor/id6469685812",
    screenshots: [
      "/mdm_mentor/screen_1.webp",
      "/mdm_mentor/screen_2.webp",
      "/mdm_mentor/screen_3.webp",
      "/mdm_mentor/screen_4.webp",
      "/mdm_mentor/screen_5.webp",
      "/mdm_mentor/screen_6.webp"
    ],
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
    realTitle: "Cub McPaws: Kids Learning App",
    desc: "Learning app for children featuring interactive games and video playback (40% session boost).",
    tag: "ED TECH",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1600",
    logo: "/cub_mcpaws/icon.webp",
    link: "https://play.google.com/store/apps/details?id=com.cubmcpawsapp&hl=en-IN",
    showFrame: false,
    screenshots: [
      "/cub_mcpaws/screen_1.webp",
      "/cub_mcpaws/screen_2.webp",
      "/cub_mcpaws/screen_3.webp",
      "/cub_mcpaws/screen_4.webp",
      "/cub_mcpaws/screen_5.webp"
    ],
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
    logo: "/donna/icon.jpeg",
    showFrame: false,
    screenshots: [
      "/donna/screen_1.webp",
      "/donna/screen_2.webp",
      "/donna/screen_3.webp",
      "/donna/screen_4.webp"
    ],
    techStack: ["Flutter", "Custom Animations", "Firebase", "BLOC", "REST APIs", "Notifications"],
    details: "An AI-powered performance telemetry dashboard engineered for on-the-go insurance agents. Leveraging advanced REST APIs and aggressive Firebase caching structures mapped securely behind BLoC matrices, this Flutter architecture natively parses massive datasets to render dynamic analytics graphs instantly on-device.",
    challenges: "Processing and normalizing massive, fragmented agent performance datasets for real-time visual analytics graphing.",
    solutions: "Implemented an aggressive BLoC caching layer to aggregate complex metrics instantly upon load, serving beautifully animated UI graphs natively without blocking the main interaction thread."
  },
  {
    title: "RANGE PLUS",
    realTitle: "RangePlus E-Commerce",
    desc: "Full-featured eCommerce app with secure payments and advanced product filtering.",
    tag: "E-COMMERCE",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1600",
    screenshots: [
      "/rangeplush/screen_1.jpeg",
      "/rangeplush/screen_2.jpeg",
      "/rangeplush/screen_3.jpeg",
      "/rangeplush/screen_4.jpeg"
    ],
    techStack: ["Flutter", "Custom Animations", "Firebase", "BLOC", "REST APIs", "Notifications", "PayPal"],
    details: "A massively scaled, full-featured eCommerce storefront deployed utilizing modern Flutter implementations. Driven deeply by reactive BLoC state trees, it integrates dynamic algorithmic product-filtering over custom REST API payloads, while utilizing strictly isolated client-side PayPal endpoints for highly secure checkout closures.",
    challenges: "Building a complex dynamic multi-parameter product filtering system that could scale across thousands of variations without UI stutter.",
    solutions: "Utilized advanced BLoC reactive state management on the client side, paired with highly optimized REST pagination strategies, allowing instant multi-parameter cart sorting and completely secure PayPal closures."
  },
  {
    title: "GALAXY WAR",
    realTitle: "Space War Game",
    desc: "Space shooting game with smooth animations and responsive controls (Flutter Flame).",
    tag: "GAMING",
    image: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&q=80&w=1600",
    screenshots: [
      "/space_war/screen_1.webp",
      "/space_war/screen_2.webp",
      "/space_war/screen_3.webp",
      "/space_war/screen_4.webp",
      "/space_war/screen_5.webp"
    ],
    techStack: ["Flutter", "Flame Engine", "GetX", "Notifications", "Firebase"],
    details: "A radically optimized geometric space shooter engine constructed directly onto the Flutter Flame Engine array. Completely bypassing the standard rigid UI widget tree, I leveraged GetX state navigation logic seamlessly executing across Firebase-backed leaderboards to render hundreds of independent collision-based particle physics systems natively per frame.",
    challenges: "Managing hundreds of simultaneous active game objects and raw projectile collision calculations within a standard Flutter hierarchy.",
    solutions: "Completely bypassed the standard widget tree by anchoring the entire game logic inside the Flame Game Engine Loop natively, successfully rendering extreme particle collisions effortlessly using GetX routing."
  },
  {
    title: "QR MANAGER",
    realTitle: "QR Code Scanner & Generator",
    logo: "/qr_scanner/icon.webp",
    desc: "Utility app to scan, generate, and store QR codes with various custom styling options.",
    tag: "UTILITY",
    image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=1600",
    screenshots: [
      "/qr_scanner/screen_1.webp",
      "/qr_scanner/screen_2.webp",
      "/qr_scanner/screen_3.webp",
      "/qr_scanner/screen_4.webp",
      "/qr_scanner/screen_5.webp",
      "/qr_scanner/screen_6.webp",
      "/qr_scanner/screen_7.webp"
    ],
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
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLandscape, setIsLandscape] = useState(false);

  // Reset active image index and landscape state when selected project changes
  React.useEffect(() => {
    setActiveImageIndex(0);
    setIsLandscape(false);
  }, [selectedProject]);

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
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group relative cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="border border-white/10 group-hover:border-white/30 transition-all duration-500 overflow-hidden relative rounded-sm bg-white/[0.01]">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800'; }}
                  className="w-full h-[360px] md:h-[400px] object-cover grayscale brightness-60 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 ease-out scale-105 group-hover:scale-100"
                />

                {/* View Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="font-dot text-xs text-white border border-white px-6 py-2.5 uppercase tracking-[0.3em] bg-black/60 shadow-xl">
                    View Project Details
                  </div>
                </div>

                {/* Corner Tag */}
                <div className="absolute top-5 left-5 font-dot text-[10px] text-white/90 border border-white/30 px-3 py-1 bg-black/60 backdrop-blur-md uppercase tracking-[0.25em] rounded-sm">
                  {project.tag}
                </div>

                {/* Project Index */}
                <div className="absolute top-5 right-5 font-dot text-[10px] text-white/50 border border-white/10 px-2.5 py-1 bg-black/60 backdrop-blur-md uppercase tracking-[0.2em] rounded-sm">
                  {(index + 1).toString().padStart(2, '0')}
                </div>
              </div>

              <div className="mt-6 flex justify-between items-start gap-4">
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-wider text-white/90 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-white/50 text-sm mt-2 max-w-md font-light leading-relaxed">
                    {project.desc}
                  </p>

                  {/* Top Tech tags preview */}
                  {project.techStack && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.techStack.slice(0, 3).map((t, idx) => (
                        <span key={idx} className="text-[9px] font-dot uppercase tracking-wider text-white/60 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-sm">
                          {t}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="text-[9px] font-dot uppercase tracking-wider text-white/40 bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded-sm">
                          +{project.techStack.length - 3} MORE
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div className="p-3.5 border border-white/10 group-hover:border-white group-hover:bg-white group-hover:text-black transition-all duration-300 rounded-sm shrink-0 mt-1">
                  <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (() => {
          const screenshots = selectedProject.screenshots && selectedProject.screenshots.length > 0
            ? selectedProject.screenshots
            : [selectedProject.image];
          const activeImage = screenshots[activeImageIndex] || selectedProject.image;
          const hasMultipleScreens = screenshots.length > 1;
          const showFrame = selectedProject.showFrame !== false;

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-8 bg-black/90 transform-gpu"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-6xl xl:max-w-7xl bg-[#0d0d0d] border border-white/15 rounded-2xl overflow-hidden flex flex-col md:flex-row max-h-[94vh] md:max-h-[90vh] shadow-2xl transform-gpu"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-30 p-2.5 bg-black/80 hover:bg-white text-white hover:text-black rounded-full transition-colors border border-white/15 cursor-pointer shadow-lg"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>

                {/* Left Column: Image / Screenshots Showcase */}
                <div className="w-full md:w-[50%] lg:w-[52%] bg-[#080808] flex flex-col justify-between shrink-0 relative overflow-hidden border-b md:border-b-0 md:border-r border-white/10 min-h-[500px] md:min-h-[640px]">
                  {/* Subtle Gradient Backdrop - Zero GPU recalculation */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_75%)] pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/85 pointer-events-none" />

                  {/* Header overlay: Tag & Counter */}
                  <div className="relative z-10 flex items-center justify-between p-4 md:p-5">
                    <div className="font-dot text-[10px] text-white/90 border border-white/25 px-3 py-1 bg-black/80 uppercase tracking-[0.25em] rounded-sm shadow-sm">
                      {selectedProject.tag}
                    </div>
                    {hasMultipleScreens && (
                      <div className="font-dot text-[10px] text-white/80 border border-white/15 px-2.5 py-1 bg-black/80 uppercase tracking-[0.2em] rounded-sm">
                        {activeImageIndex + 1} / {screenshots.length}
                      </div>
                    )}
                  </div>

                  {/* Main Display: Smooth Smartphone / Tablet Device Mockup */}
                  <div className="relative z-10 flex-1 flex items-center justify-center p-3 sm:p-5 overflow-hidden w-full">
                    {hasMultipleScreens ? (
                      <div className="relative flex items-center justify-center w-full h-full min-h-[380px] md:min-h-[500px]">
                        {showFrame ? (
                          /* Adaptive Clean Device Chassis */
                          <div
                            className={`relative z-20 transition-all duration-300 bg-[#121212] border-2 border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center justify-center shrink-0 ${isLandscape
                              ? 'w-[96%] max-w-[530px] aspect-[16/10] rounded-[2rem] p-2.5'
                              : 'h-[400px] sm:h-[490px] md:h-[550px] lg:h-[600px] max-h-[73vh] aspect-[9/19] rounded-[2.5rem] p-2.5'
                              }`}
                          >
                            {/* Speaker Notch Pill */}
                            {isLandscape ? (
                              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 h-14 w-3.5 bg-[#0a0a0a] rounded-full z-30 flex flex-col items-center justify-center border border-white/10 pointer-events-none">
                                <div className="w-1.5 h-1.5 rounded-full bg-black mb-1.5 border border-white/5"></div>
                                <div className="w-1 h-5 rounded-full bg-white/15"></div>
                              </div>
                            ) : (
                              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-[#0a0a0a] rounded-full z-30 flex items-center justify-center border border-white/10 pointer-events-none">
                                <div className="w-2 h-2 rounded-full bg-black mr-2 border border-white/5"></div>
                                <div className="w-6 h-1 rounded-full bg-white/15"></div>
                              </div>
                            )}

                            {/* Screen Viewport */}
                            <div
                              className={`w-full h-full overflow-hidden bg-black relative flex items-center justify-center ${isLandscape ? 'rounded-[1.4rem]' : 'rounded-[1.9rem]'
                                }`}
                            >
                              <img
                                key={activeImage}
                                src={activeImage}
                                alt={selectedProject.title}
                                loading="eager"
                                decoding="async"
                                onLoad={(e) => {
                                  const img = e.target;
                                  if (img.naturalWidth && img.naturalHeight) {
                                    setIsLandscape(img.naturalWidth > img.naturalHeight);
                                  }
                                }}
                                onError={(e) => {
                                  e.target.src =
                                    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800';
                                }}
                                className={`w-full h-full animate-fadeIn transition-all duration-200 ${isLandscape ? 'object-contain' : 'object-cover object-top'
                                  }`}
                              />
                            </div>
                          </div>
                        ) : (
                          /* Frameless Image Display */
                          <div className="relative z-20 w-full h-full flex items-center justify-center">
                            <img
                              key={activeImage}
                              src={activeImage}
                              alt={selectedProject.title}
                              loading="eager"
                              decoding="async"
                              onError={(e) => {
                                e.target.src =
                                  'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800';
                              }}
                              className="w-full h-full object-contain animate-fadeIn rounded-xl shadow-2xl border border-white/10"
                            />
                          </div>
                        )}

                        {/* Left & Right Arrow Navigation */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
                          }}
                          className="absolute left-2 sm:left-4 z-30 p-3 bg-black/85 hover:bg-white text-white hover:text-black rounded-full border border-white/20 transition-colors cursor-pointer shadow-xl active:scale-95"
                          aria-label="Previous screenshot"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
                          }}
                          className="absolute right-2 sm:right-4 z-30 p-3 bg-black/85 hover:bg-white text-white hover:text-black rounded-full border border-white/20 transition-colors cursor-pointer shadow-xl active:scale-95"
                          aria-label="Next screenshot"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    ) : (
                      <div className="w-full h-full p-3 flex items-center justify-center">
                        <img
                          src={activeImage}
                          alt={selectedProject.title}
                          loading="eager"
                          decoding="async"
                          onError={(e) => {
                            e.target.src =
                              'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800';
                          }}
                          className={`w-full h-full max-h-[550px] ${showFrame ? 'object-cover' : 'object-contain'} rounded-xl border border-white/10 shadow-xl`}
                        />
                      </div>
                    )}
                  </div>

                  {/* Thumbnail Row for multi-screens */}
                  {hasMultipleScreens && (
                    <div className="relative z-10 py-3.5 px-4 bg-black/90 border-t border-white/10 flex items-center justify-center gap-3 overflow-x-auto">
                      {screenshots.map((shot, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIndex(sIdx);
                          }}
                          className={`relative shrink-0 rounded-lg overflow-hidden border transition-all duration-200 cursor-pointer ${activeImageIndex === sIdx
                            ? 'border-white scale-105 shadow-md ring-2 ring-white/70'
                            : 'border-white/20 opacity-40 hover:opacity-90'
                            }`}
                        >
                          <img
                            src={shot}
                            alt={`Preview ${sIdx + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="w-11 h-18 md:w-13 md:h-20 object-cover object-center bg-black"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Column: Project Details Info */}
                <div className="w-full md:w-[50%] lg:w-[48%] p-6 md:p-8 lg:p-10 flex flex-col overflow-y-auto max-h-[55vh] md:max-h-[90vh]">
                  <div className="font-dot text-xs text-white/40 mb-3 uppercase tracking-[0.4em]">PROJECT_DETAILS</div>

                  {/* Header with App Logo */}
                  <div className="flex items-start gap-4 mb-4">
                    {selectedProject.logo && (
                      <img
                        src={selectedProject.logo}
                        alt={`${selectedProject.title} logo`}
                        className="w-12 h-12 md:w-14 md:h-14 rounded-xl border border-white/20 object-cover shadow-lg shrink-0 bg-black/40 mt-1"
                      />
                    )}
                    <div>
                      <h3 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase text-white leading-tight">
                        {selectedProject.title}
                      </h3>
                      {selectedProject.realTitle && (
                        <div className="text-emerald-400 font-dot text-xs md:text-sm uppercase tracking-wider mt-1.5 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                          {selectedProject.realTitle}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="w-12 h-[2px] bg-white/20 mb-6 shrink-0"></div>

                  <p className="text-white/70 text-base md:text-lg leading-relaxed font-light mb-8">
                    {selectedProject.details || selectedProject.desc}
                  </p>

                  {/* Challenges and Solutions Render Block */}
                  {selectedProject.challenges && selectedProject.solutions && (
                    <div className="flex flex-col gap-4 mb-8">
                      <div className="bg-white/[0.02] border border-white/10 p-5 rounded-md relative overflow-hidden transition-all hover:border-red-500/30">
                        <div className="absolute top-0 left-0 w-1 h-full bg-red-500/70"></div>
                        <h4 className="font-dot text-[10px] text-white/70 uppercase tracking-[0.3em] mb-2 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                          System Objective / Challenge
                        </h4>
                        <p className="text-white/60 text-sm leading-relaxed">{selectedProject.challenges}</p>
                      </div>
                      <div className="bg-white/[0.02] border border-white/10 p-5 rounded-md relative overflow-hidden transition-all hover:border-emerald-500/30">
                        <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/70"></div>
                        <h4 className="font-dot text-[10px] text-white/70 uppercase tracking-[0.3em] mb-2 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                          Architectural Solution
                        </h4>
                        <p className="text-white/60 text-sm leading-relaxed">{selectedProject.solutions}</p>
                      </div>
                    </div>
                  )}

                  {/* Technologies Stack */}
                  {selectedProject.techStack && (
                    <div className="mb-8">
                      <div className="font-dot text-[10px] text-white/40 uppercase tracking-[0.3em] mb-3">TECHNOLOGIES_USED</div>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.techStack.map((tech, idx) => (
                          <span key={idx} className="text-xs font-bold uppercase tracking-wider text-white/80 bg-white/[0.04] border border-white/10 px-3.5 py-1.5 rounded-sm shadow-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Footer Bar: Status & Link */}
                  <div className="mt-auto pt-6 border-t border-white/10 flex flex-wrap gap-4 justify-between items-center">
                    <div className="text-xs font-dot text-white/40 uppercase tracking-widest flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      Status: <span className="text-white/80">{selectedProject.status || "Completed"}</span>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap">
                      {selectedProject.appStore && (
                        <a
                          href={selectedProject.appStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-dot text-xs uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2 rounded-sm font-bold transition-all shadow-md hover:scale-[1.02] cursor-pointer"
                        >
                          App Store <ArrowUpRight size={13} />
                        </a>
                      )}
                      {selectedProject.playStore && (
                        <a
                          href={selectedProject.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-dot text-xs uppercase tracking-wider text-black bg-white hover:bg-white/90 px-3.5 py-2 rounded-sm font-bold transition-all shadow-md hover:shadow-white/20 hover:scale-[1.02] cursor-pointer"
                        >
                          Google Play <ArrowUpRight size={13} />
                        </a>
                      )}
                      {!selectedProject.appStore && !selectedProject.playStore && selectedProject.link && (
                        <a
                          href={selectedProject.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-dot text-xs uppercase tracking-wider text-black bg-white hover:bg-white/90 px-4 py-2.5 rounded-sm font-bold transition-all shadow-md hover:shadow-white/20 hover:scale-[1.02] cursor-pointer"
                        >
                          {selectedProject.link.includes('apple.com') ? 'App Store' : 'Play Store'} <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
