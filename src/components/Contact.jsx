import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight, Download, CheckCircle2, Loader2 } from 'lucide-react';

const Contact = () => {
  // Download State Management
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    
    // Resume download logic
    const link = document.createElement('a');
    link.href = '/Mahesh_Surwase_Resume.pdf'; 
    link.download = 'Mahesh_Surwase_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Fake loading effect for animation
    setTimeout(() => {
      setIsDownloading(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-dark relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 blur-[100px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4">Get In Touch</h2>
              <h3 className="text-5xl font-heading font-extrabold text-white uppercase leading-tight">
                Let's Build <br /> <span className="text-muted">Something Great.</span>
              </h3>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-5 group">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:border-accent/50 transition-colors">
                  <Mail className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Email Me</p>
                  <p className="text-white font-medium">msurwase333@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:border-accent/50 transition-colors">
                  <Phone className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Call Me</p>
                  <p className="text-white font-medium">+91 9359094659</p>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:border-accent/50 transition-colors">
                  <MapPin className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Location</p>
                  <p className="text-white font-medium">PCMC, Pune, India</p>
                </div>
              </div>
            </div>

            {/* --- NEW: DOWNLOAD RESUME BUTTON --- */}
            <div className="pt-8">
              <motion.button
                onClick={handleDownload}
                disabled={isDownloading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-4 rounded-xl font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300 flex items-center gap-3
                  ${isSuccess ? 'bg-green-500 text-white' : 'bg-white/5 border border-white/10 text-white hover:bg-accent hover:text-dark hover:border-accent'}
                `}
              >
                <AnimatePresence mode="wait">
                  {isDownloading ? (
                    <motion.div key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                      <Loader2 className="animate-spin" size={18} /> DOWNLOADING...
                    </motion.div>
                  ) : isSuccess ? (
                    <motion.div key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                      <CheckCircle2 size={18} /> DONE!
                    </motion.div>
                  ) : (
                    <motion.div key="d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                      <Download size={18} /> GET MY RESUME
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="p-10 bg-white/[0.02] border border-white/5 rounded-3xl backdrop-blur-xl"
          >
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] text-muted uppercase tracking-[0.2em] font-bold">Full Name</label>
                <input type="text" className="w-full bg-dark/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-accent transition-all" placeholder="Your Name" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-muted uppercase tracking-[0.2em] font-bold">Message</label>
                <textarea rows="4" className="w-full bg-dark/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-accent transition-all" placeholder="How can I help you?"></textarea>
              </div>
              <button className="w-full py-4 bg-accent text-dark font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-white transition-all shadow-[0_0_20px_rgba(0,242,255,0.2)]">
                SEND MESSAGE <ArrowRight size={18} />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;