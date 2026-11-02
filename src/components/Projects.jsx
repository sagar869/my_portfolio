import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const PROJECTS = [
  {
    title: "LAS – Location Awareness System",
    displayTitle: "LOCATION AWARENESS SYSTEM (L&T / DRDO)",
    logo: "/las/icon.webp",
    desc: "Mission-critical GIS location awareness with GeoServer, MapTiler, offline .tif/.shp spatial formats, and real-time geofencing.",
    tag: "GIS & Defence",
    status: "Enterprise & Defence",
    featured: true,
    image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?auto=format&fit=crop&q=80&w=1600",
    // screenshots: [
    //   "/las/screen_1.webp",
    //   "/las/screen_2.webp",
    //   "/las/screen_3.webp",
    //   "/las/screen_4.webp"
    // ],
    techStack: ["Flutter", "Dart", "GeoServer", "MapTiler", ".tif / .shp Raster & Vector Maps", "Background Geofencing", "Hive NoSQL", "Offline-to-Online Sync"],
    details: "Developed cross-platform location-awareness capabilities for a high-reliability operational solution involving L&T and DRDO. Engineered offline mapping with GeoServer and MapTiler, handling custom .tif and .shp spatial map formats, background tracking, real-time alerts, secure authentication, and resilient offline-to-online data synchronization.",
    challenges: "Rendering and caching massive offline geospatial raster (.tif) and vector (.shp) layers smoothly while sustaining continuous high-precision GPS tracking under hostile connectivity.",
    solutions: "Engineered local tile caching pipelines coupled with adaptive background location queues and geofencing triggers, maintaining reliable tracking with zero data loss upon reconnection."
  },
  {
    title: "OP – Offline Communication Application",
    displayTitle: "OFFLINE P2P NETWORKING SYSTEM",
    desc: "Continuous offline peer-to-peer data transmission over TCP and UDP socket connections without requiring an internet connection.",
    tag: "Networking & Sockets",
    status: "High Reliability Protocol",
    featured: true,
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter", "Dart", "TCP/IP Sockets", "UDP Datagrams", "Peer-to-Peer Communication", "Binary Packet Serialization", "Clean Architecture"],
    details: "Architected a zero-internet, offline peer-to-peer communication platform. Utilizes raw TCP (Transmission Control Protocol) and UDP (User Datagram Protocol) socket connections for continuous, bidirectional data streaming between field endpoints without cloud dependency.",
    challenges: "Achieving guaranteed continuous packet delivery over noisy, ad-hoc peer networks without connection drops or buffer overflows.",
    solutions: "Implemented custom packet framing, automatic UDP broadcast handshakes, and TCP fallback reconnect streams with binary buffering, ensuring seamless data flow in zero-bandwidth environments."
  },
  {
    title: "Mydocmate Doctor",
    displayTitle: "MDM DOCTOR APP",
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
    desc: "Cross-platform clinical teleconsultation suite featuring encrypted WebRTC video via Agora SDK, AI chatbot assistance, and prescription workflows.",
    tag: "Health Tech",
    featured: true,
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter Web", "Flutter Mobile", "Agora RTC", "AI Chatbot", "Provider", "REST APIs", "Firebase Cloud Messaging", "Razorpay"],
    details: "Part of the MDM healthcare ecosystem spanning Android, iOS, and Web. Contributed to a reported 25% reduction in app load time, integrated AI chatbot capabilities, and implemented Agora SDK for real-time encrypted voice/video consultations.",
    challenges: "Synchronizing real-time interactive video with patient telemetry overlays while maintaining low latency on congested mobile networks.",
    solutions: "Engineered dynamic bitrate fallbacks within Agora RTC alongside token exchange middleware, guaranteeing 30+ fps video continuity and crystal-clear audio."
  },
  {
    title: "Mydocmate Patient",
    displayTitle: "MDM PATIENTS APP",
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
    desc: "Patient portal for instant booking, EHR management, multilingual accessibility (+20% user engagement), and digital prescription history.",
    tag: "Health Tech",
    featured: true,
    image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter Web & Mobile", "BLoC Pattern", "Multilingual i18n", "Firebase DB", "Agora RTC", "Razorpay", "REST APIs"],
    details: "The primary consumer-facing mobile application for the MDM ecosystem. Powered by a deterministic BLoC state architecture, it handles slot booking, multilingual localization, distributed payment verification, and encrypted health document storage.",
    challenges: "Preventing concurrent overlapping slot bookings during flash doctor consultation hours without causing frontend lockups.",
    solutions: "Developed transactional slot reservation protocols backed by Firebase Cloud Functions and BLoC optimistic concurrency, eliminating double-bookings across 10,000+ active users."
  },
  {
    title: "Mydocmate Mentor",
    displayTitle: "MDM MENTOR APP",
    logo: "/mdm_mentor/icon.webp",
    appStore: "https://apps.apple.com/in/app/mydocmate-mentor/id6469685812",
    link: "https://apps.apple.com/in/app/mydocmate-mentor/id6469685812",
    screenshots: [
      "/mdm_mentor/screen_1.webp",
      "/mdm_mentor/screen_2.webp",
      "/mdm_mentor/screen_3.webp",
      "/mdm_mentor/screen_4.webp",
      "/mdm_mentor/screen_5.webp"
    ],
    desc: "Professional healthcare and career mentorship platform with appointment scheduling, video consultations, and milestone tracking.",
    tag: "Education",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter Web", "Flutter Mobile", "Agora RTC", "Provider", "Firebase", "Razorpay"],
    details: "Built healthcare and mentorship experiences covering appointment scheduling, patient/mentor workflows, video consultations, and automated reminders. Features zero-latency live chat before seamlessly transitioning into encrypted video rooms.",
    challenges: "Minimizing database read quotas while keeping real-time instant messaging and calendar synchronizations active across multiple tabs.",
    solutions: "Implemented an indexed local cache layer with debounced snapshot listeners, reducing Firebase operation costs by 35% without degrading responsiveness."
  },
  {
    title: "Donna for Agents",
    displayTitle: "DONNA FOR AGENTS (AI & LOCAL LLM)",
    desc: "AI-powered analytics platform for independent insurance brokers, combining cloud model APIs and local LLM workflows via Ollama.",
    tag: "AI & Local LLM",
    featured: true,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600",
    logo: "/donna/icon.jpeg",
    showFrame: false,
    screenshots: [
      "/donna/screen_1.webp",
      "/donna/screen_2.webp",
      "/donna/screen_3.webp",
      "/donna/screen_4.webp"
    ],
    techStack: ["Flutter", "Ollama Local LLM", "OpenAI & Gemini APIs", "Dynamic Visual Graphs", "Firebase", "BLoC Pattern"],
    details: "An AI-powered analytics and portfolio intelligence platform for independent insurance agents and brokers. Features on-device local LLM workflows using Ollama alongside cloud AI APIs for automated policy insight extraction, commission forecasting, and cohort analysis.",
    challenges: "Executing low-latency local LLM inferences and streaming token completions cleanly to mobile/desktop UI without blocking visual chart updates.",
    solutions: "Architected a dedicated background inference isolate for Ollama HTTP streams, piping real-time generative tokens smoothly into the UI reactive stream."
  },
  {
    title: "Cub McPaws: Kids Learning",
    displayTitle: "CUB MCPAWS",
    desc: "Interactive early learning platform with video playback, comments, sharing, and gamification (+40% session retention boost).",
    tag: "EdTech & Play",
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
    techStack: ["Flutter", "Custom Painter", "BLoC", "Firebase", "Interactive Video Playback"],
    details: "Enhanced the learning and content experience with video playback, interactive comments, community sharing, and engaging pedagogical UI flows, directly driving a reported 40% increase in session retention.",
    challenges: "Achieving butter-smooth 60fps animations for children's vector graphics without generating thermal throttling on low-spec hardware.",
    solutions: "Transferred heavy geometry calculations to pre-baked CustomPainter render objects and optimized the widget rebuild trees, slashing UI thread CPU usage by 45%."
  },
  {
    title: "RangePlus E-Commerce",
    displayTitle: "RANGE PLUS",
    desc: "High-scale mobile e-commerce platform with faceted product discovery, instant filtering, and responsive checkout.",
    tag: "E-Commerce",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1600",
    screenshots: [
      "/rangeplush/screen_1.jpeg",
      "/rangeplush/screen_2.jpeg",
      "/rangeplush/screen_3.jpeg",
      "/rangeplush/screen_4.jpeg"
    ],
    techStack: ["Flutter", "Reactive BLoC", "Payment Gateways", "REST APIs", "Cloud Messaging"],
    details: "Led the development of application features including product discovery, advanced filtering, responsive UI, and secure payment integrations. Improved checkout conversion through user-flow and interface enhancements.",
    challenges: "Maintaining zero UI stutter while filtering across catalogs of thousands of inventory items with varying attributes.",
    solutions: "Constructed asynchronous debounce pipelines and virtualized lists, guaranteeing 60fps scroll stability throughout heavy product catalog navigation."
  },
  {
    title: "Galaxy Guardian – Flutter Flame Game",
    displayTitle: "GALAXY GUARDIAN",
    desc: "2D space-shooting arcade game built with Flutter Flame, implementing custom particle physics, collision detection, and gameplay loops.",
    tag: "Mobile Gaming",
    image: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&q=80&w=1600",
    screenshots: [
      "/space_war/screen_1.webp",
      "/space_war/screen_2.webp",
      "/space_war/screen_3.webp",
      "/space_war/screen_4.webp",
      "/space_war/screen_5.webp"
    ],
    techStack: ["Flutter", "Flutter Flame 2D Engine", "Collision Detection", "Custom Audio Engine", "State Management"],
    details: "Developed a fast-paced 2D space shooter in Flutter Flame. Implemented physics animations, responsive touch joystick controls, collision detection, enemy wave spawning, and continuous gameplay loop optimization.",
    challenges: "Running particle collision math across hundreds of simultaneous bullets without triggering garbage collection pauses.",
    solutions: "Employed object-pooling design patterns within the Flame game loop, eliminating runtime object allocations during intensive firefights."
  },
  {
    title: "EyeMan – Communication & Navigation",
    displayTitle: "EYEMAN NAVIGATION",
    desc: "Feature-rich communication and navigation application with real-time positioning, geofencing, and responsive mobile layouts.",
    tag: "Navigation",
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter", "Google Maps SDK", "Real-Time Tracking", "Geofencing", "Firebase Realtime"],
    details: "Designed and developed a feature-rich communication and navigation application with a seamless user experience, responsive layouts, and real-time location telemetry.",
    challenges: "Preventing marker icon flashing and map stutter when dozens of team members update coordinates simultaneously.",
    solutions: "Implemented smooth marker interpolation algorithms that tween coordinate changes over 500ms intervals, giving fluid visual movements."
  },
  {
    title: "Hora – Astrology Application",
    displayTitle: "HORA ASTROLOGY",
    desc: "Astrology application featuring daily planetary predictions, Chaughadiya insights, dynamic content management, and responsive UI.",
    tag: "Lifestyle & Math",
    image: "https://images.unsplash.com/photo-1532968961962-810cb8ce6645?auto=format&fit=crop&q=80&w=1600",
    techStack: ["Flutter", "Ephemeris Engine", "Dynamic Content Management", "Responsive UI", "Firestore"],
    details: "Developed an astrology application featuring daily predictions and Chaughadiya insights. Integrated dynamic content management and responsive UI components for cross-device fidelity.",
    challenges: "Running multi-variable planetary longitude algorithms on client devices without freezing the UI thread.",
    solutions: "Executed heavy celestial math in background Flutter worker isolates, returning parsed coordinates cleanly to the display layer."
  },
  {
    title: "QR Code Suite",
    displayTitle: "QR MANAGER",
    logo: "/qr_scanner/icon.webp",
    desc: "Privacy-focused, offline-first barcode and QR scanner/generator with local vector styling and instant export.",
    tag: "Utility",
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
    techStack: ["Flutter", "Hive NoSQL", "Camera / Barcode ML", "Vector Generator"],
    details: "An offline-first utility that operates without network permissions. Uses Hive database for sub-millisecond history search and on-device QR vector rendering.",
    challenges: "Ensuring zero-latency camera frame scanning and instant local history persistence without cloud latency.",
    solutions: "Integrated ML Kit barcode scanning with Hive memory-mapped files, delivering instant recognition within 100 milliseconds of viewfinder alignment."
  }
];

const FILTER_TABS = ["All", "Featured", "Enterprise & GIS", "Health Tech", "AI & Sockets", "Apps & Games"];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLandscape, setIsLandscape] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    setActiveImageIndex(0);
    setIsLandscape(false);
  }, [selectedProject]);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedProject]);

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Featured") return project.featured;
    if (activeFilter === "Enterprise & GIS") return project.tag.includes("GIS") || project.tag.includes("Enterprise");
    if (activeFilter === "Health Tech") return project.tag.includes("Health");
    if (activeFilter === "AI & Sockets") return project.tag.includes("AI") || project.tag.includes("Sockets") || project.tag.includes("Networking");
    if (activeFilter === "Apps & Games") return project.tag.includes("Gaming") || project.tag.includes("EdTech") || project.tag.includes("Utility") || project.tag.includes("E-Commerce") || project.tag.includes("Navigation") || project.tag.includes("Lifestyle");
    return true;
  });

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
      >
        <div>
          <div className="section-badge mb-4">
            <FolderKanban size={12} className="text-white" />
            <span>Curated Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
            Featured Systems & Applications
          </h2>
          <p className="text-base sm:text-lg text-[#999999] max-w-xl font-normal leading-relaxed">
            Enterprise platforms, health-tech consultation engines, and high-performance consumer applications delivered to commercial production.
          </p>
        </div>

        {/* Filter Pills in Pure Monochrome */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#121212] p-1.5 rounded-full shadow-inner">
          {FILTER_TABS.map((tab) => (
            <motion.button
              key={tab}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(tab)}
              className={`text-xs font-medium px-4 py-2 rounded-full transition-all cursor-pointer ${activeFilter === tab
                  ? 'bg-white text-black font-semibold shadow-md'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.08]'
                }`}
            >
              {tab}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => {
          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group card-surface flex flex-col overflow-hidden cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Card Image Banner */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0A0A]">
                <img
                  src={project.image}
                  alt={project.title}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800';
                  }}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent pointer-events-none" />

                {/* Top Overlay Badge */}
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="text-[10px] font-mono-code font-medium uppercase tracking-wider text-white/90 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
                    {project.tag}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono-code uppercase tracking-wider text-white bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full">
                      <Sparkles size={10} />
                      Featured
                    </span>
                  )}
                </div>

                {/* App Logo if available */}
                {project.logo && (
                  <div className="absolute bottom-3 left-3.5 z-10 w-9 h-9 rounded-xl overflow-hidden bg-black/80 shadow-md">
                    <img src={project.logo} alt="" className="w-full h-full object-cover" />
                  </div>
                )}

                {/* Hover CTA Indicator */}
                <div className="absolute bottom-3 right-3.5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-black bg-white px-3.5 py-1.5 rounded-full shadow-lg">
                    <span>Inspect</span>
                    <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <h3 className="text-base font-bold text-white group-hover:text-white/80 transition-colors">
                      {project.title}
                    </h3>
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      className="p-1.5 rounded-full bg-white/[0.04] text-white/40 group-hover:text-white group-hover:bg-white/10 transition-colors shrink-0"
                    >
                      <ArrowUpRight size={15} />
                    </motion.div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#999999] line-clamp-2 leading-relaxed mb-5 font-normal">
                    {project.desc}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {project.techStack.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium text-white/60 bg-white/[0.04] px-2.5 py-1 rounded-full group-hover:bg-white/[0.08] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-[10px] font-medium text-white/40 bg-white/[0.02] px-2 py-1 rounded-full">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Project Details Modal in Pure Monochrome */}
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
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/90 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 20 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-5xl bg-[#0F0F0F] rounded-3xl overflow-hidden flex flex-col md:flex-row max-h-[92vh] shadow-[0_30px_100px_rgba(0,0,0,0.95)]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Close Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-30 p-2.5 bg-black/70 hover:bg-white text-white hover:text-black rounded-full transition-all cursor-pointer shadow-lg backdrop-blur-md"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </motion.button>

                {/* Left Showcase */}
                <div className="w-full md:w-[48%] lg:w-[50%] bg-[#080808] flex flex-col justify-between shrink-0 relative overflow-hidden min-h-[360px] md:min-h-[580px]">

                  {/* Top Bar */}
                  <div className="relative z-10 flex items-center justify-between p-4 bg-black/50 backdrop-blur-sm">
                    <span className="text-[11px] font-mono-code font-medium text-white/80 uppercase tracking-wider bg-white/[0.08] px-3 py-1 rounded-full">
                      {selectedProject.tag}
                    </span>
                    {hasMultipleScreens && (
                      <span className="text-[11px] font-mono-code text-white/60">
                        {activeImageIndex + 1} of {screenshots.length}
                      </span>
                    )}
                  </div>

                  {/* Main Display */}
                  <div className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
                    {hasMultipleScreens ? (
                      <div className="relative flex items-center justify-center w-full h-full">
                        {showFrame ? (
                          <div
                            className={`relative z-20 transition-all duration-300 bg-[#1A1A1A] shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex items-center justify-center shrink-0 ${isLandscape
                                ? 'w-[96%] max-w-[480px] aspect-[16/10] rounded-[1.8rem] p-2.5'
                                : 'h-[360px] sm:h-[440px] md:h-[500px] max-h-[68vh] aspect-[9/19] rounded-[2.2rem] p-2'
                              }`}
                          >
                            {/* Device Speaker Notch */}
                            {!isLandscape && (
                              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-14 h-3 bg-[#0A0A0A] rounded-full z-30 flex items-center justify-center pointer-events-none">
                                <div className="w-1.5 h-1.5 rounded-full bg-white/20 mr-1.5" />
                                <div className="w-4 h-1 rounded-full bg-white/10" />
                              </div>
                            )}

                            {/* Viewport Screen */}
                            <div className="w-full h-full overflow-hidden bg-black rounded-[1.7rem] relative flex items-center justify-center">
                              <img
                                key={activeImage}
                                src={activeImage}
                                alt={selectedProject.title}
                                loading="eager"
                                onLoad={(e) => {
                                  const img = e.target;
                                  if (img.naturalWidth && img.naturalHeight) {
                                    setIsLandscape(img.naturalWidth > img.naturalHeight);
                                  }
                                }}
                                onError={(e) => {
                                  e.target.src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800';
                                }}
                                className={`w-full h-full transition-opacity duration-200 ${isLandscape ? 'object-contain' : 'object-cover object-top'
                                  }`}
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="relative z-20 w-full h-full flex items-center justify-center">
                            <img
                              key={activeImage}
                              src={activeImage}
                              alt={selectedProject.title}
                              className="w-full h-full max-h-[480px] object-contain rounded-2xl shadow-2xl"
                            />
                          </div>
                        )}

                        {/* Navigation Arrows */}
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
                          }}
                          className="absolute left-1 sm:left-3 z-30 p-2.5 bg-black/80 hover:bg-white text-white hover:text-black rounded-full transition-all cursor-pointer shadow-lg"
                          aria-label="Previous screenshot"
                        >
                          <ChevronLeft size={18} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
                          }}
                          className="absolute right-1 sm:right-3 z-30 p-2.5 bg-black/80 hover:bg-white text-white hover:text-black rounded-full transition-all cursor-pointer shadow-lg"
                          aria-label="Next screenshot"
                        >
                          <ChevronRight size={18} />
                        </motion.button>
                      </div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-2">
                        <img
                          src={activeImage}
                          alt={selectedProject.title}
                          className="w-full h-full max-h-[460px] object-contain rounded-2xl shadow-xl"
                        />
                      </div>
                    )}
                  </div>

                  {/* Thumbnail Row */}
                  {hasMultipleScreens && (
                    <div className="relative z-10 py-3 px-4 bg-black/80 flex items-center justify-center gap-2 overflow-x-auto">
                      {screenshots.map((shot, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIndex(sIdx);
                          }}
                          className={`relative shrink-0 rounded-lg overflow-hidden transition-all cursor-pointer ${activeImageIndex === sIdx
                              ? 'scale-105 ring-2 ring-white shadow-md'
                              : 'opacity-40 hover:opacity-85'
                            }`}
                        >
                          <img
                            src={shot}
                            alt=""
                            className="w-10 h-16 object-cover object-center bg-black"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Details Panel */}
                <div className="w-full md:w-[52%] lg:w-[50%] p-6 sm:p-8 flex flex-col overflow-y-auto max-h-[60vh] md:max-h-[92vh]">

                  {/* Header Title with Logo */}
                  <div className="flex items-start gap-4 mb-5">
                    {selectedProject.logo && (
                      <img
                        src={selectedProject.logo}
                        alt=""
                        className="w-12 h-12 rounded-2xl object-cover shadow-md shrink-0 bg-white/5"
                      />
                    )}
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight">
                        {selectedProject.title}
                      </h3>
                      {selectedProject.displayTitle && selectedProject.displayTitle !== selectedProject.title && (
                        <div className="text-xs font-mono-code text-white/50 uppercase tracking-wider mt-1">
                          {selectedProject.displayTitle}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Narrative Details */}
                  <p className="text-sm sm:text-base text-white/85 leading-relaxed font-normal mb-6">
                    {selectedProject.details || selectedProject.desc}
                  </p>

                  {/* Challenges & Solutions in Pure Monochrome */}
                  {selectedProject.challenges && selectedProject.solutions && (
                    <div className="space-y-3 mb-6">
                      <div className="bg-white/[0.04] p-4 rounded-2xl">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-white/90 mb-1.5">
                          <AlertCircle size={14} className="text-white/60" />
                          <span>Core Technical Challenge</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#999999] leading-relaxed">
                          {selectedProject.challenges}
                        </p>
                      </div>

                      <div className="bg-white/[0.04] p-4 rounded-2xl">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-white/90 mb-1.5">
                          <CheckCircle2 size={14} className="text-white" />
                          <span>Engineered Solution</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#999999] leading-relaxed">
                          {selectedProject.solutions}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Tech Stack Chips */}
                  <div className="mb-6">
                    <div className="text-[11px] font-mono-code uppercase text-white/45 tracking-wider mb-2.5">
                      Architecture & Technologies
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-medium text-white/80 bg-white/[0.05] px-3 py-1 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Modal Footer Links */}
                  <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-white/50 font-mono-code flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse-dot" />
                      Status: <span className="text-white/80">{selectedProject.status || "Shipped to Production"}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {selectedProject.appStore && (
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={selectedProject.appStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary !text-xs !py-2 !px-4 cursor-pointer"
                        >
                          <span>App Store</span>
                          <ExternalLink size={12} />
                        </motion.a>
                      )}
                      {selectedProject.playStore && (
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={selectedProject.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary !text-xs !py-2 !px-4 cursor-pointer"
                        >
                          <span>Google Play</span>
                          <ExternalLink size={12} />
                        </motion.a>
                      )}
                      {!selectedProject.appStore && !selectedProject.playStore && selectedProject.link && (
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={selectedProject.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary !text-xs !py-2 !px-4 cursor-pointer"
                        >
                          <span>View Application</span>
                          <ExternalLink size={12} />
                        </motion.a>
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
