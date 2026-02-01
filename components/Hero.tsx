
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Download } from 'lucide-react';
import HeroScene from './HeroScene';
import diyaImg from '@/Diya.png';
import resumeImg from '@/Diya_resume.png';

const Hero: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12"
    >
      {/* 3D Background Scene */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 container mx-auto px-6 text-center pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8 flex flex-col items-center gap-6"
        >
          {/* Prominent Circular Photo with Enhanced Pulsing Neon Glow */}
          <div className="relative group pointer-events-auto">
            {/* Outer Rotating Dashed Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-8 rounded-full border border-cyan-500/20 border-dashed"
            />

            {/* Secondary Pulse Ring */}
            <motion.div
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -inset-4 rounded-full border border-cyan-400/30"
            />

            {/* Core Pulsing Glow Effect */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 rounded-full bg-cyan-400 blur-3xl z-0"
            />

            <div className="relative z-10 w-40 h-40 md:w-56 md:h-56 rounded-full border-2 border-cyan-500/50 p-2 overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.4)] bg-black/50 backdrop-blur-md transition-all duration-500 group-hover:shadow-[0_0_80px_rgba(6,182,212,0.7)] group-hover:border-cyan-400 group-hover:scale-105">
              <div className="w-full h-full rounded-full bg-cyan-900/10 flex items-center justify-center overflow-hidden">
                <img
                  src={diyaImg}
                  alt="Diya R"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>

          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] uppercase font-bold tracking-[0.3em]">
            Digital Architect | Agentic AI Specialist
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl md:text-9xl font-extrabold tracking-tighter mb-8 leading-[0.9]"
        >
          DIYA R<br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            PORTFOLIO
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-xl mx-auto text-lg text-white/60 mb-12 font-light leading-relaxed px-4 pointer-events-auto"
        >
          Transforming complex logic into seamless human experiences. Specialized in React, Python, and Multi-Agent AI systems that define the future.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 pointer-events-auto"
        >
          <button
            onClick={() => scrollTo('projects')}
            className="px-10 py-4 bg-cyan-500 text-black font-bold uppercase text-xs tracking-widest rounded-full hover:bg-cyan-400 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_-5px_rgba(6,182,212,0.5)]"
          >
            Explore My Work
          </button>

          <a href={resumeImg} download="Diya_Resume.png" className="group relative px-10 py-4 bg-white/5 border border-white/20 text-white font-bold uppercase text-xs tracking-widest rounded-full hover:border-cyan-500/50 transition-all overflow-hidden inline-flex items-center">
            <div className="absolute inset-0 bg-cyan-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative flex items-center gap-2">
              Download Resume <Download size={14} className="group-hover:translate-y-1 transition-transform" />
            </span>
          </a>

          <button
            onClick={() => scrollTo('contact')}
            className="px-10 py-4 text-white/40 font-bold uppercase text-xs tracking-widest rounded-full hover:text-white transition-all"
          >
            Get In Touch
          </button>
        </motion.div>
      </motion.div>

      {/* Futuristic Systems Indicator */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 hidden xl:block z-20"
      >
        <div className="glass-panel p-4 rounded-2xl border-cyan-500/20 border-r-4">
          <div className="text-[10px] text-cyan-400 uppercase tracking-widest mb-2 font-bold">Node Status: Active</div>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map(i => (
              <motion.div
                key={i}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                className={`w-1.5 h-6 rounded-full ${i < 5 ? 'bg-cyan-500/60' : 'bg-white/10'}`}
              />
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 cursor-pointer pointer-events-auto"
        onClick={() => scrollTo('about')}
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-cyan-500 to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.3em]">Initialize Navigation</span>
      </motion.div>
    </section>
  );
};

export default Hero;
