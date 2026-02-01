
import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Github, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 mb-4"
          >
            <div className="w-12 h-[1px] bg-cyan-500" />
            <span className="text-cyan-500 font-bold uppercase tracking-[0.3em] text-[10px]">Contact</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-12"
          >
            GET IN <br /> 
            <span className="text-white/20">TOUCH</span>
          </motion.h2>

          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <a href="mailto:diya29kkl@gmail.com" className="w-14 h-14 rounded-2xl glass-panel border border-white/10 flex items-center justify-center group-hover:border-cyan-500/50 transition-colors">
                <Mail className="text-white/60 group-hover:text-cyan-400 transition-colors" />
              </a>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-bold">Email</p>
                <p className="text-lg font-medium">diya29kkl@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl glass-panel border border-white/10 flex items-center justify-center group-hover:border-purple-500/50 transition-colors">
                <MapPin className="text-white/60 group-hover:text-purple-400 transition-colors" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-bold">Location</p>
                <p className="text-lg font-medium">Puducherry, India</p>
              </div>
            </div>
            <div className="flex gap-4 pt-4">
               <a href="https://github.com/diyadevstream-byte" target="_blank" className="p-4 rounded-xl glass-panel border border-white/10 hover:border-cyan-500/50 transition-all">
                  <Github size={20} />
               </a>
               <a href="https://linkedin.com/in/diya-r-584038392" target="_blank" className="p-4 rounded-xl glass-panel border border-white/10 hover:border-cyan-500/50 transition-all">
                  <Linkedin size={20} />
               </a>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="glass-panel p-10 rounded-[3rem] border border-white/10 relative"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 blur-3xl rounded-full" />
          
          <form className="relative z-10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 ml-4">Name</label>
                <input 
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-cyan-500/50 focus:outline-none transition-all placeholder:text-white/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 ml-4">Email</label>
                <input 
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-cyan-500/50 focus:outline-none transition-all placeholder:text-white/20"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 ml-4">Message</label>
              <textarea 
                rows={4}
                placeholder="Let's build the future together."
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-cyan-500/50 focus:outline-none transition-all placeholder:text-white/20 resize-none"
              ></textarea>
            </div>
            <button className="w-full py-5 rounded-2xl bg-white text-black font-black uppercase tracking-[0.3em] text-xs hover:bg-cyan-500 hover:text-white transition-all flex items-center justify-center gap-3">
              Send Message <Send size={16} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
