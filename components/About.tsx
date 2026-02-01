
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, GraduationCap, Cpu } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 mb-4"
          >
            <div className="w-12 h-[1px] bg-cyan-500" />
            <span className="text-cyan-500 font-bold uppercase tracking-[0.3em] text-[10px]">Academic Summary</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tighter"
          >
            FUTURE TECH <br /> VISIONARY
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:col-span-8 glass-panel rounded-[2rem] p-10 flex flex-col justify-center relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <GraduationCap size={180} />
            </div>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-white/80 mb-8 relative z-10">
              Motivated first-year <span className="text-white font-medium underline decoration-cyan-500/50">B.Tech CSEBS</span> student at Sri Manakula Vinayagar Engineering College. Currently gaining practical experience in <span className="text-white font-medium italic">AWS cloud services</span> and full-stack development. Eager to contribute to real-world projects and build innovative solutions.
            </p>
            <div className="flex flex-wrap gap-4 relative z-10">
              {['B.Tech CSEBS (2025-2029)', 'Full-Stack Development', 'Cloud Architecture', 'Cybersecurity', 'Agentic AI'].map(tag => (
                <span key={tag} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-white/60 tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4 glass-panel rounded-[2rem] p-8 border-l-4 border-cyan-500/50"
          >
            <div className="flex flex-col h-full gap-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
                  <Cpu size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Technosprint Info Solutions</h4>
                  <p className="text-sm text-white/40 leading-relaxed">Canada-remote Internship: Focused on AWS (EC2, IAM) and full-stack development.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                  <Shield size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Cybersecurity</h4>
                  <p className="text-sm text-white/40 leading-relaxed">Training in secure coding, threat awareness, and system protection.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                  <Zap size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Achievements</h4>
                  <p className="text-sm text-white/40 leading-relaxed">2nd Runner-Up at National Level AI Agentic Hackathon.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
