import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Cpu, Layers } from 'lucide-react';
import aboutBg from '../assets/about-bg.jpg'; // Leonardo kadhun ghetleli image

const About = () => {
  const highlights = [
    { icon: <Settings size={22} />, title: "Valve Expertise", desc: "Centric, Double & Triple Offset Designs" },
    { icon: <Layers size={22} />, title: "3D Modeling", desc: "Expert in Creo & AutoCAD Drafting" },
    { icon: <Cpu size={22} />, title: "Precision", desc: "Mechanical Calculations & Simulations" },
  ];

  return (
    <section id="experience" className="py-32 bg-[#080808] relative overflow-hidden">
      
      {/* --- Section Background Image (The Drafting Look) --- */}
      <div className="absolute inset-0 z-0 opacity-[0.07] pointer-events-none">
        <img 
          src={aboutBg} 
          alt="Drafting Background" 
          className="w-full h-full object-cover grayscale"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: Image with Industrial Frame */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Geometric accents behind the image */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-accent/30 rounded-tl-3xl"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-accent/30 rounded-br-3xl"></div>
            
            <div className="relative p-2 bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm group">
              <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img 
                src="src/assets/mahesh.jpeg" 
                alt="Mahesh Surwase" 
                className="w-full aspect-[4/5] object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
            </div>
          </motion.div>

          {/* Right: Professional Narrative */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-10 bg-accent"></div>
                <h2 className="text-accent font-bold tracking-[0.4em] uppercase text-[10px]">Professional Profile</h2>
              </div>
              <h3 className="text-5xl md:text-6xl font-heading font-extrabold text-white tracking-tighter leading-none">
                Engineering <br /> <span className="text-muted">With Precision.</span>
              </h3>
              <p className="text-gray-400 text-lg font-light leading-relaxed max-w-xl">
                I am a Mechanical Design Engineer with a deep passion for high-precision components. With 2 years in the valve industry, I bridge the gap between complex 3D modeling and real-world manufacturing efficiency.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div key={index} className="group p-6 bg-white/[0.03] border border-white/5 rounded-2xl hover:border-accent/40 transition-all duration-500">
                  <div className="text-accent mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h4 className="text-white font-heading font-bold text-sm mb-1 uppercase tracking-tight">{item.title}</h4>
                  <p className="text-muted text-xs font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;