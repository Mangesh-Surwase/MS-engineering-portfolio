import React from 'react';
import { motion } from 'framer-motion';
// Logos import
import pjvLogo from '../assets/pjv-logo.jpg';
import bajajLogo from '../assets/bajaj-logo.png';
import timelineBg from '../assets/timeline1-bg.jpg';

const Timeline = () => {
  const experiences = [
    {
      role: "Design Engineer",
      company: "PJ Valves Manufacturing Pvt. Ltd.",
      logo: pjvLogo,
      duration: "March 2024 - Present",
      location: "Bhosari, Pune",
      details: [
        "Centric, Double Offset & Triple Offset valve designs with 3D modeling.",
        "Mechanical calculations for stem torque, wall thickness, and bolting strength.",
        "Managed BOM and change requests (ECR) through SAP.",
        "Supported API and ISO audits with robust technical documentation."
      ]
    },
    {
      role: "Trainee Engineer",
      company: "Bajaj Auto Ltd.",
      logo: bajajLogo,
      duration: "Sept 2020 - Oct 2022",
      location: "Pune, Maharashtra",
      details: [
        "Line Engineer for Three Wheeler Engine & Transmission Assembly.",
        "Managed assembly for BS6 & BS4 engines (145cc to 470cc).",
        "Implemented Kaizens and Karakuris for cycle time reduction.",
        "Supervised pre-delivery inspection and R&D trials on assembly line."
      ]
    }
  ];

  return (
    <section id="experience" className="py-32 bg-[#080808] relative overflow-hidden">
      
      {/* --- Minimalist Square Grid Background --- */}
      <div className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none">
        <img 
          src={timelineBg} 
          alt="Technical Grid" 
          className="w-full h-full object-cover"
        />
        {/* Subtle Overlay to blend with dark theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808]"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-[1px] w-8 bg-accent/50"></div>
            <span className="text-accent font-bold tracking-[0.4em] uppercase text-[10px]">Professional Path</span>
            <div className="h-[1px] w-8 bg-accent/50"></div>
          </motion.div>
          
          <h3 className="text-5xl font-heading font-extrabold text-white uppercase tracking-tighter">
            Experience <span className="text-muted">History.</span>
          </h3>
        </div>

        <div className="relative">
          {/* Central Animated Line (Refined) */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent/40 via-white/10 to-transparent"></div>

          <div className="space-y-28">
            {experiences.map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`relative flex flex-col md:flex-row items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Glow Dot (Industrial Style) */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-dark border-2 border-accent rounded-full z-10 shadow-[0_0_15px_rgba(0,242,255,0.4)]"></div>

                {/* Content Card (Glassmorphic Square) */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-16">
                  <div className="p-8 bg-white/[0.01] border border-white/5 rounded-2xl backdrop-blur-xl hover:border-accent/30 hover:bg-white/[0.03] transition-all duration-500 group relative">
                    
                    {/* Corner Accent */}
                    <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10 rounded-tr-2xl group-hover:border-accent transition-colors"></div>

                    {/* Logo & Header */}
                    <div className="flex items-center gap-5 mb-8">
                      <div className="w-14 h-14 bg-white rounded-xl p-2.5 flex items-center justify-center shadow-2xl border border-white/10 group-hover:scale-105 transition-transform duration-500">
                        <img src={exp.logo} alt={exp.company} className="w-full object-contain" />
                      </div>
                      <div>
                        <span className="text-accent font-bold text-[10px] tracking-widest uppercase">{exp.duration}</span>
                        <h4 className="text-2xl font-heading font-bold text-white tracking-tighter leading-none mt-1">{exp.role}</h4>
                      </div>
                    </div>

                    <p className="text-[11px] text-muted font-bold mb-6 flex items-center gap-2 uppercase tracking-[0.2em] border-b border-white/5 pb-4">
                      {exp.company} <span className="w-1 h-1 bg-accent/40 rounded-full"></span> {exp.location}
                    </p>
                    
                    <ul className="space-y-5">
                      {exp.details.map((detail, idx) => (
                        <li key={idx} className="text-gray-400 text-xs leading-relaxed font-light flex gap-4 group-hover:text-gray-200 transition-colors">
                          <span className="text-accent font-bold mt-1 opacity-70">0{idx + 1}</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;