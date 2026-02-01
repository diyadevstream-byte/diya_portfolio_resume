
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowRight, X, Sparkles, Code, Globe } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  image: string;
  description: string;
  details: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  large?: boolean;
}

const ProjectCard: React.FC<{
  project: Project;
  onOpen: (p: Project) => void;
}> = ({ project, onOpen }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ 
      rotateY: project.large ? 1 : 3, 
      rotateX: -1,
      scale: 1.01,
    }}
    className={`group relative glass-panel rounded-[2.5rem] overflow-hidden transition-all duration-500 perspective-1000 ${
      project.large ? 'md:col-span-2 md:row-span-2' : 'col-span-1'
    }`}
  >
    <div className="relative h-full min-h-[400px]">
      <img 
        src={project.image} 
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-20 group-hover:opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <span className="text-cyan-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-2">
          {project.category}
        </span>
        <h3 className={`font-extrabold tracking-tight text-white mb-4 ${
          project.large ? 'text-4xl' : 'text-2xl'
        }`}>
          {project.title}
        </h3>
        <p className="text-white/60 text-sm mb-6 max-w-lg leading-relaxed line-clamp-2">
          {project.description}
        </p>
        
        <div className="flex items-center gap-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button 
            onClick={() => onOpen(project)}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-500 text-black text-xs font-bold uppercase tracking-widest hover:bg-cyan-400 transition-colors pointer-events-auto"
          >
            Case Study <ArrowRight size={14} />
          </button>
          <div className="flex gap-2">
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full glass-panel border-white/20 hover:bg-white/10 transition-colors text-white pointer-events-auto"
            >
              <Github size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.9, y: 20, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      exit={{ scale: 0.9, y: 20, opacity: 0 }}
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto glass-panel rounded-[3rem] border-white/10 shadow-2xl"
    >
      <button 
        onClick={onClose}
        className="fixed top-6 right-6 p-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors z-50"
      >
        <X size={20} />
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="h-64 lg:h-full relative overflow-hidden bg-cyan-900/20">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent lg:hidden" />
        </div>

        <div className="p-8 md:p-12 lg:p-16 space-y-8">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] uppercase font-bold tracking-[0.2em] mb-4">
              {project.category}
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white mb-6">
              {project.title}
            </h2>
            <p className="text-lg text-white/70 leading-relaxed font-light">
              {project.details}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-cyan-500">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map(s => (
                <span key={s} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white/60 font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-8 flex flex-wrap gap-4">
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-full bg-cyan-500 text-black text-xs font-bold uppercase tracking-widest hover:bg-cyan-400 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/20"
            >
              <Globe size={16} /> Live Project
            </a>
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-full border border-white/10 bg-white/5 text-white text-xs font-bold uppercase tracking-widest hover:border-cyan-500/50 transition-all"
            >
              <Github size={16} /> View Source
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    { 
      title: 'MENSTRUAL INTELLIGENCE & WELLNESS', 
      category: 'Agentic AI / Health', 
      image: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?q=80&w=800&auto=format&fit=crop', 
      description: 'Award-winning platform integrating Multi-Agent systems to interpret medical reports (PCOD) and predict cycle variations.',
      details: 'This project utilizes advanced LangChain multi-agent systems to analyze complex medical data. It features a predictive engine for hormonal shifts, providing personalized diet and lifestyle optimization. Awarded 2nd Runner-Up at the National AI Hackathon for its innovative approach to agentic medical reasoning.',
      stack: ['React', 'LangChain', 'Python', 'FastAPI', 'Gemini AI'],
      liveUrl: 'https://diya-wellness.vercel.app',
      githubUrl: 'https://github.com/diyadevstream-byte/menstrual-intelligence',
      large: true 
    },
    { 
      title: 'MULTI-AGENT HEALTH AI', 
      category: 'Healthcare', 
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600&auto=format&fit=crop',
      description: 'An intelligent system delivering phase-specific diet and lifestyle guidance to optimize hormonal balance.',
      details: 'Focuses on the biochemical aspect of health. The system uses a specialized agent that cross-references user bloodwork with nutritional databases to suggest optimal micronutrient intake across different biological phases.',
      stack: ['Python', 'Azure AI', 'Tailwind CSS', 'PostgreSQL'],
      liveUrl: 'https://health-ai-diya.vercel.app',
      githubUrl: 'https://github.com/diyadevstream-byte/health-ai-agents'
    },
    { 
      title: 'BIO-ADAPTIVE PRODUCTIVITY', 
      category: 'Work Efficiency', 
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
      description: 'Work Sync dashboard that allocates tasks based on cognitive energy levels by aligning workloads with biological rhythms.',
      details: 'A revolutionary task manager that syncs with wearable data (HRV, Sleep) to determine the best time for deep work. It intelligently reorganizes your calendar to match peak cognitive states.',
      stack: ['React Native', 'AWS Lambda', 'DynamoDB', 'TensorFlow.js'],
      liveUrl: 'https://work-sync-diya.vercel.app',
      githubUrl: 'https://github.com/diyadevstream-byte/bio-productivity'
    },
    { 
      title: 'AGENTIC AI IGNITE', 
      category: 'Hackathon Project', 
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
      description: 'National Level Hackathon submission securing 2nd Runner-Up position for innovative AI agent architecture.',
      details: 'A proof-of-concept exploring autonomous debugging agents. The system can traverse codebases, identify security vulnerabilities, and propose fixes using a fleet of specialized LLM agents coordinated via a lead agent.',
      stack: ['Gemini 2.0', 'LangGraph', 'Node.js', 'Docker'],
      liveUrl: 'https://ai-ignite-diya.vercel.app',
      githubUrl: 'https://github.com/diyadevstream-byte/agentic-ignite',
      large: true
    },
  ];

  return (
    <section id="projects" className="py-24 bg-black/30 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-20">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 mb-4"
            >
              <div className="w-12 h-[1px] bg-cyan-500" />
              <span className="text-cyan-500 font-bold uppercase tracking-[0.3em] text-[10px]">Case Studies</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tighter"
            >
              MY INNOVATIONS
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} onOpen={(project) => setSelectedProject(project)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
