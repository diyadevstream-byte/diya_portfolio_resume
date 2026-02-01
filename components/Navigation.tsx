
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layout, User, Code, Folder, MessageSquare } from 'lucide-react';

const navItems = [
  { name: 'Home', icon: Layout, id: 'home' },
  { name: 'About', icon: User, id: 'about' },
  { name: 'Stack', icon: Code, id: 'tech' },
  // Fixed line 10: replaced undefined ProjectsSectionID with Folder icon and added missing id property
  { name: 'Projects', icon: Folder, id: 'projects' }, 
  { name: 'Contact', icon: MessageSquare, id: 'contact' },
];

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'py-4' : 'py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => scrollTo('home')}
        >
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter">
            DIYA<span className="text-cyan-500"> R</span>
          </span>
        </motion.div>

        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex items-center gap-1 p-1 glass-panel rounded-full border border-white/10 transition-shadow ${
            scrolled ? 'shadow-lg shadow-cyan-500/5' : ''
          }`}
        >
          <button onClick={() => scrollTo('home')} className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-white/60 hover:text-cyan-400 hover:bg-white/5 transition-all group">
            <Layout size={14} className="group-hover:scale-110 transition-transform" />
            <span className="hidden md:block uppercase tracking-widest">Home</span>
          </button>
          <button onClick={() => scrollTo('about')} className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-white/60 hover:text-cyan-400 hover:bg-white/5 transition-all group">
            <User size={14} className="group-hover:scale-110 transition-transform" />
            <span className="hidden md:block uppercase tracking-widest">About</span>
          </button>
          <button onClick={() => scrollTo('tech')} className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-white/60 hover:text-cyan-400 hover:bg-white/5 transition-all group">
            <Code size={14} className="group-hover:scale-110 transition-transform" />
            <span className="hidden md:block uppercase tracking-widest">Stack</span>
          </button>
          <button onClick={() => scrollTo('projects')} className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-white/60 hover:text-cyan-400 hover:bg-white/5 transition-all group">
            <Folder size={14} className="group-hover:scale-110 transition-transform" />
            <span className="hidden md:block uppercase tracking-widest">Projects</span>
          </button>
          <button onClick={() => scrollTo('contact')} className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-white/60 hover:text-cyan-400 hover:bg-white/5 transition-all group">
            <MessageSquare size={14} className="group-hover:scale-110 transition-transform" />
            <span className="hidden md:block uppercase tracking-widest">Contact</span>
          </button>
        </motion.nav>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:block"
        >
          <a href="#" className="px-6 py-2 rounded-full border border-white/20 text-xs font-bold uppercase tracking-widest hover:border-cyan-500 hover:text-cyan-400 transition-all inline-block">
            Resume
          </a>
        </motion.div>
      </div>
    </header>
  );
};

export default Navigation;
