import React from 'react';
import { motion } from 'framer-motion';
import { Target, ShieldCheck, Activity } from 'lucide-react';

// Images import kara
import proj1 from '../assets/project1.jpg';
import proj2 from '../assets/project2.jpg';
import proj3 from '../assets/project3.jpg';

const Projects = () => {
  const projects = [
    {
      title: "Triple Offset Valve Design",
      category: "Critical Flow Control",
      image: proj1,
      challenge: "Leakage issues in extreme high-temperature steam lines.",
      solution: "Implemented Triple Offset geometry with metal-to-metal sealing.",
      result: "Zero-leakage performance achieved as per API 598 standards.",
      tech: ["Creo", "Stress Analysis", "API 609"]
    },
    {
      title: "Double Offset Valve Series",
      category: "Oil & Gas Industry",
      image: proj2,
      challenge: "High torque requirements leading to actuator sizing issues.",
      solution: "Optimized disc-stem offset to reduce operating torque by 15%.",
      result: "Significant cost reduction in actuator selection for clients.",
      tech: ["AutoCAD", "DFA/DFM", "ASME B16.34"]
    },
    {
      title: "Centric Valve Prototype",
      category: "Water Treatment",
      image: proj3,
      challenge: "Premature seat wear in abrasive fluid conditions.",
      solution: "Developed a specialized elastomer liner with reinforced backing.",
      result: "Extended valve life cycle by 40% in field trials.",
      tech: ["Material Science", "Prototyping", "ISO 5211"]
    }
  ];

  return (
    <section id="projects" className="py-32 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent font-bold tracking-[0.4em] uppercase text-[10px] mb-4"
          >
            Mechanical Portfolio
          </motion.h2>
          <h3 className="text-5xl font-heading font-extrabold text-white tracking-tighter">
            Engineering <span className="text-muted">Case Studies.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-[#111] border border-white/5 rounded-[2rem] overflow-hidden hover:border-accent/30 transition-all duration-500 shadow-2xl"
            >
              {/* Image Section */}
              <div className="h-60 relative overflow-hidden">
                <img src={proj.image} alt={proj.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent opacity-80"></div>
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 bg-accent text-dark text-[10px] font-black uppercase tracking-widest rounded-full">
                    {proj.category}
                  </span>
                </div>
              </div>

              {/* Case Study Content */}
              <div className="p-8 space-y-6">
                <h4 className="text-2xl font-heading font-bold text-white tracking-tight">{proj.title}</h4>
                
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <Activity size={18} className="text-red-500 shrink-0 mt-1" />
                    <p className="text-gray-400 text-sm"><span className="text-white font-bold">Challenge:</span> {proj.challenge}</p>
                  </div>
                  <div className="flex gap-4">
                    <ShieldCheck size={18} className="text-accent shrink-0 mt-1" />
                    <p className="text-gray-400 text-sm"><span className="text-white font-bold">Solution:</span> {proj.solution}</p>
                  </div>
                  <div className="flex gap-4">
                    <Target size={18} className="text-green-500 shrink-0 mt-1" />
                    <p className="text-gray-400 text-sm"><span className="text-white font-bold">Result:</span> {proj.result}</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 flex flex-wrap gap-2">
                  {proj.tech.map((t, idx) => (
                    <span key={idx} className="text-[9px] px-3 py-1 bg-white/5 text-muted rounded-md uppercase font-bold tracking-widest">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;