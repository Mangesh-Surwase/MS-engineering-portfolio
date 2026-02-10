import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, ShieldCheck, Database, Settings, PenTool } from 'lucide-react';
import skillsBg from '../assets/skills-bg.jpg'; // Leonardo kadhun ghetleli image

const Skills = () => {
  const skillCategories = [
    {
      title: "Design & Modeling",
      icon: <PenTool className="text-accent" size={24} />,
      skills: ["Creo (Sheet Metal, Assembly)", "AutoCAD (Detailed Drafting)", "CATIA V5", "NX CAD"]
    },
    {
      title: "Mechanical Analysis",
      icon: <Calculator className="text-accent" size={24} />,
      skills: ["Torque & Stress Calculations", "Wall Thickness Analysis", "ANSYS Workbench", "DFA/DFM Simulations"]
    },
    {
      title: "Industry Standards",
      icon: <ShieldCheck className="text-accent" size={24} />,
      skills: ["API 609 / 598 (Valve Standards)", "ASME B16.34 / B16.5", "ISO 5211 (Actuator Mounting)", "Quality & Safety Audits"]
    },
    {
      title: "Core Operations",
      icon: <Settings className="text-accent" size={24} />,
      skills: ["SAP (BOM & ECR Management)", "Material Selection (ASTM/AISI)", "Prototyping & Testing", "Manufacturing Workflows"]
    }
  ];

  return (
    <section id="skills" className="py-32 bg-[#080808] relative overflow-hidden">
      
      {/* --- HUD / Technical Background Layer --- */}
      <div className="absolute inset-0 z-0 opacity-[0.12] pointer-events-none">
        <img 
          src={skillsBg} 
          alt="Technical Interface" 
          className="w-full h-full object-cover scale-110"
        />
        {/* Dark Vignette to keep focus on cards */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-[#080808]"></div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 mb-4"
          >
            <div className="h-[1px] w-12 bg-accent"></div>
            <span className="text-accent font-bold tracking-[0.4em] uppercase text-[10px]">Technical Prowess</span>
          </motion.div>
          
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-heading font-extrabold text-white tracking-tighter"
          >
            Engineering <span className="text-muted">Toolkit.</span>
          </motion.h3>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="group p-8 bg-white/[0.03] border border-white/10 rounded-3xl backdrop-blur-xl 
                         hover:bg-accent/[0.05] hover:border-accent/40 transition-all duration-500 relative overflow-hidden"
            >
              {/* Subtle Card Glow on Hover */}
              <div className="absolute -inset-1 bg-accent/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="relative z-10">
                <div className="mb-8 p-4 bg-dark/80 border border-white/5 w-fit rounded-2xl group-hover:bg-accent group-hover:text-dark transition-all duration-500">
                  {cat.icon}
                </div>
                
                <h4 className="text-white font-heading font-bold text-lg mb-6 tracking-tight uppercase">{cat.title}</h4>
                
                <ul className="space-y-4">
                  {cat.skills.map((skill, idx) => (
                    <li key={idx} className="text-gray-400 text-sm font-light flex items-center gap-3 group-hover:text-gray-200 transition-colors">
                      <span className="w-1.5 h-1.5 bg-accent/40 rounded-full group-hover:bg-accent group-hover:scale-125 transition-all"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;