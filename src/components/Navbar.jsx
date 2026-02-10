import React, { useState } from 'react';
import { Menu, X, ChevronRight, Mail, Linkedin } from 'lucide-react';
import logo from '../assets/ms-logoff.jpg'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className="fixed w-full z-[100] bg-dark/60 backdrop-blur-2xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            
            {/* 1. MS DESIGN Branding Section */}
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="relative">
                <div className="absolute -inset-2 bg-accent/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <img 
                  src={logo} 
                  alt="MS" 
                  className="relative w-11 h-11 object-contain rounded-lg shadow-2xl border border-white/10 group-hover:scale-105 transition-transform" 
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-heading font-black text-2xl tracking-tighter leading-none">
                  MS <span className="text-accent">DESIGN</span>
                </span>
                <span className="text-[8px] text-muted tracking-[0.5em] uppercase font-bold mt-1">
                  Precision Engineering
                </span>
              </div>
            </div>

            {/* 2. Desktop Menu (Ultra-Sleek) */}
            <div className="hidden md:block">
              <div className="flex items-center space-x-10">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="relative text-muted hover:text-white text-[10px] font-bold tracking-[0.25em] uppercase transition-all duration-300 group"
                  >
                    {link.name}
                    <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span>
                  </a>
                ))}
              </div>
            </div>

            {/* 3. Mobile Toggle Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(true)}
                className="text-white hover:text-accent p-2 bg-white/5 rounded-full transition-all"
              >
                <Menu size={24} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 4. Right-Side Premium Mobile Drawer */}
      <div 
        className={`fixed inset-0 z-[110] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        {/* Backdrop overlay */}
        <div className="absolute inset-0 bg-dark/90 backdrop-blur-md" onClick={() => setIsOpen(false)}></div>
        
        {/* Drawer Panel */}
        <div 
          className={`absolute right-0 top-0 h-full w-[80%] max-w-sm bg-[#0C0C0C] border-l border-white/5 shadow-2xl transition-transform duration-500 ease-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          {/* Drawer Header */}
          <div className="p-8 flex items-center justify-between border-b border-white/5">
            <span className="text-white font-heading font-black text-xl tracking-tighter uppercase">
              MS <span className="text-accent">Menu</span>
            </span>
            <button onClick={() => setIsOpen(false)} className="p-2 text-muted hover:text-white">
              <X size={24} />
            </button>
          </div>

          {/* Drawer Links */}
          <div className="flex-grow p-8 space-y-6">
            {navLinks.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-between text-white text-3xl font-heading font-bold uppercase tracking-tighter"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <span className="group-hover:text-accent group-hover:translate-x-2 transition-all duration-300">
                  {link.name}
                </span>
                <ChevronRight className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
              </a>
            ))}
          </div>

          {/* Drawer Footer (Branding & Links) */}
          <div className="p-8 border-t border-white/5 space-y-4">
            <p className="text-muted text-[10px] uppercase tracking-widest font-bold text-accent">Connect</p>
            <div className="flex gap-4">
              <a href="mailto:msurwase333@gmail.com" className="p-3 bg-white/5 rounded-xl text-white hover:bg-accent hover:text-dark transition-all">
                <Mail size={20} />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-xl text-white hover:bg-accent hover:text-dark transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;