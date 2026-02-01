
import React, { Suspense, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Background3D from './components/Background3D';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading for 3D assets
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-cyan-500/30">
      {/* Global 3D Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        <Background3D />
      </div>

      <AnimatePresence>
        {!isLoaded ? (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center flex-col gap-4"
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: "circOut" }}
          >
            <div className="w-12 h-12 border-t-2 border-cyan-500 rounded-full animate-spin" />
            <span className="font-display tracking-[0.2em] text-cyan-500 text-xs font-bold uppercase">Initialising Diya's Portfolio...</span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="relative z-10">
        <Navigation />
        
        <main>
          <Hero />
          <About />
          <TechStack />
          <Projects />
          <Contact />
        </main>

        <footer className="py-12 border-t border-white/5 bg-black/40 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-display font-bold text-lg tracking-wider uppercase">DIYA R<span className="text-cyan-500">.</span></span>
              <p className="text-xs text-white/40">© 2024 Diya R Portfolio. Built for the future.</p>
            </div>
            <div className="flex gap-8">
              {['Twitter', 'Github', 'LinkedIn'].map((social) => (
                <a 
                  key={social}
                  href={social === 'Github' ? 'https://github.com/diyadevstream-byte' : social === 'LinkedIn' ? 'https://linkedin.com/in/diya-r-584038392' : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-widest text-white/50 hover:text-cyan-500 transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
