import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MouseEffect from './components/MouseEffect';

function App() {
  return (
    <div className="relative min-h-screen bg-[#070709] text-[#F3F3F5] selection:bg-white selection:text-black antialiased">
      {/* Base Global Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-0 grid-pattern-base" aria-hidden="true" />

      {/* Interactive Cursor Drag & Hover Grid Spotlight */}
      <MouseEffect />
      
      {/* Cinematic Ambient Lighting */}
      <div className="fixed inset-0 pointer-events-none z-0 ambient-glow" aria-hidden="true" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
