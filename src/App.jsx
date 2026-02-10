import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-dark min-h-screen text-white selection:bg-accent selection:text-dark">
      
      <Navbar />

      <main>
        {/* Entrance Section */}
        <Hero />

        {/* Professional Summary */}
        <About />

        {/* Engineering Toolkit */}
        <Skills />

        {/* Career Timeline (PJV & Bajaj) */}
        <Timeline />

        {/* Valve Design Projects */}
        <Projects />

        {/* Get In Touch */}
        <Contact />
      </main>

      {/* Footer */}
      <footer className="py-16 text-center border-t border-white/5 bg-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="h-[1px] w-12 bg-accent/30"></div>
            <span className="text-accent font-heading font-black text-2xl tracking-tighter">MS DESIGN</span>
            <div className="h-[1px] w-12 bg-accent/30"></div>
          </div>
          
          <div className="text-muted text-[10px] tracking-[0.4em] uppercase font-bold">
            © 2026 Mahesh Surwase. Built with Precision Engineering.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;