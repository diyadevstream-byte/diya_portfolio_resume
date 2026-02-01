
import React from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';

const SkillIcon: React.FC<{ name: string; color: string }> = ({ name, color }) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.05 }}
    className="group relative flex flex-col items-center gap-4"
  >
    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center glass-panel border border-white/10 group-hover:border-[${color}]/50 transition-colors shadow-xl`}>
      <div 
        className="w-10 h-10 rounded-lg blur-md opacity-20 group-hover:opacity-60 transition-opacity absolute" 
        style={{ backgroundColor: color }}
      />
      <div className="relative font-display font-black text-2xl tracking-tighter opacity-80 group-hover:opacity-100 transition-opacity uppercase">
        {name.slice(0, 2)}
      </div>
    </div>
    <span className="text-[10px] uppercase font-bold tracking-widest text-white/40 group-hover:text-white transition-colors">
      {name}
    </span>
  </motion.div>
);

const TechStack: React.FC = () => {
  const technologies = [
    { name: 'React', color: '#00f2ff' },
    { name: 'Python', color: '#ffd43b' },
    { name: 'JavaScript', color: '#f7df1e' },
    { name: 'AWS', color: '#ff9900' },
    { name: 'Supabase', color: '#3ecf8e' },
    { name: 'Azure', color: '#0078d4' },
    { name: 'MySQL', color: '#4479a1' },
    { name: 'Gemini AI', color: '#8e75ff' },
  ];

  return (
    <section id="tech" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-cyan-500 font-bold uppercase tracking-[0.4em] text-xs"
          >
            Technical Arsenal
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold tracking-tighter mt-4"
          >
            CORE SKILLS
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center justify-center">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <SkillIcon name={tech.name} color={tech.color} />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] pointer-events-none opacity-10">
        <Canvas>
          <ambientLight intensity={1} />
          <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <Sphere args={[2, 64, 64]} scale={1.5}>
              <MeshDistortMaterial
                color="#00f2ff"
                attach="material"
                distort={0.4}
                speed={2}
                wireframe
              />
            </Sphere>
          </Float>
        </Canvas>
      </div>
    </section>
  );
};

export default TechStack;
