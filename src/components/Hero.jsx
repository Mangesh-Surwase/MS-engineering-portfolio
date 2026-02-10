import React from 'react';
import { motion } from 'framer-motion';
import blueprint from '../assets/blueprint.jpg'; 

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080808] px-6">
      
      {/* 1. Engineering Grid (Mobile optimized) */}
      <div 
        className="absolute inset-0 opacity-[0.15] pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(#00f2ff 1px, transparent 1px), linear-gradient(90deg, #00f2ff 1px, transparent 1px)`, 
          backgroundSize: '40px 40px' 
        }}
      ></div>

      {/* 2. Background Blueprint with better contrast */}
      <div className="absolute inset-0 z-0">
        <img 
          src={blueprint} 
          alt="Mechanical Design" 
          className="w-full h-full object-cover opacity-20 mix-blend-screen contrast-150 scale-110 md:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808]"></div>
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center">
        
        {/* RE-DESIGNED: Professional Neon Badge (Highly Visible on Mobile) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 px-6 py-2 rounded-lg border border-accent/30 bg-accent/10 backdrop-blur-md shadow-[0_0_20px_rgba(0,242,255,0.1)]"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <p className="text-accent font-heading font-black tracking-[0.3em] uppercase text-[10px] md:text-xs">
              Mechanical Design Engineer
            </p>
          </div>
        </motion.div>

        {/* Name: Responsive Typography */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-heading font-extrabold text-white tracking-tighter leading-[1] mb-6"
        >
          MAHESH <br className="block md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500"> SURWASE</span>
        </motion.h1>

        {/* Bio: Clean & Readable on Mobile */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="space-y-4 max-w-2xl px-2"
        >
          <p className="text-gray-200 text-base md:text-xl font-medium leading-relaxed">
            Specializing in <span className="text-accent">Centric & Offset Valve Modeling</span> at PJ Valves Manufacturing. 
          </p>
          <p className="text-gray-400 text-[13px] md:text-base font-light leading-relaxed hidden sm:block">
            High-precision 3D Modeling (Creo/AutoCAD) & DFA/DFM analysis for industrial excellence.
          </p>
        </motion.div>

        {/* Action Buttons (Full width on mobile) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center px-4"
        >
          <button 
            onClick={() => scrollToSection('projects')}
            className="group relative px-10 py-4 bg-accent text-dark font-black text-xs tracking-[0.2em] rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,242,255,0.3)] hover:scale-105 active:scale-95 transition-all"
          >
            EXPLORE PROJECTS
          </button>
          
          <button 
            onClick={() => scrollToSection('contact')}
            className="px-10 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-black text-xs tracking-[0.2em] rounded-xl hover:bg-white/10 hover:border-accent/40 transition-all"
          >
            LET'S TALK
          </button>
        </motion.div>
      </div>

      {/* Background Gear (Animated) */}
      <div className="absolute -bottom-10 -left-10 opacity-10 pointer-events-none">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="border-[15px] border-dashed border-accent w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full"
          />
      </div>

    </section>
  );
};

export default Hero;