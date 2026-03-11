'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PluginPanel } from '@/components/plugin/PluginPanel';
import { ExternalLink, Github, Layers, Zap, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

const projects = [
  {
    id: 'arch-boilerplate',
    name: 'Frontend Architecture Boilerplate',
    tech: ['Next.js', 'TypeScript', 'Zustand'],
    description: 'A production-ready boilerplate focusing on scalable architecture, reusable hooks, and centralized API services.',
    github: '#',
    demo: '#',
    icon: Layers,
    color: 'primary'
  },
  {
    id: 'erp-system',
    name: 'ERP Business System',
    tech: ['React', 'Recharts', 'Tailwind'],
    description: 'Enterprise-grade dashboard with complex data visualization, modular architecture, and real-time analytics.',
    github: '#',
    demo: '#',
    icon: Zap,
    color: 'highlight'
  },
  {
    id: 'perf-case-study',
    name: 'Performance Optimization',
    tech: ['Lighthouse', 'Web Vitals', 'Next.js'],
    description: 'A deep dive into optimizing Core Web Vitals, reducing bundle sizes by 40% and achieving 100/100 Lighthouse scores.',
    github: '#',
    demo: '#',
    icon: ShieldCheck,
    color: 'glow'
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 max-w-7xl mx-auto">
      <div className="mb-12 space-y-2">
        <h2 className="text-3xl font-display font-bold text-white">Project <span className="text-studio-primary">Rack</span></h2>
        <p className="text-slate-400 font-mono text-sm uppercase tracking-widest">Modules // 03 Loaded</p>
      </div>

      <div className="space-y-8">
        {projects.map((project, index) => (
          <PluginPanel 
            key={project.id} 
            title={`Rack Unit 0${index + 1} // ${project.id.toUpperCase()}`}
            glowColor={project.color as any}
            className="group"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-1 flex justify-center">
                <div className={cn(
                  "p-4 rounded-xl bg-black/40 border border-white/10",
                  project.color === 'primary' ? 'text-studio-primary' :
                  project.color === 'highlight' ? 'text-studio-highlight' : 'text-studio-glow'
                )}>
                  <project.icon className="w-8 h-8" />
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-studio-primary transition-colors">
                  {project.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-mono text-slate-400 uppercase">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-slate-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col lg:flex-row gap-4 justify-end">
                <a 
                  href={project.github}
                  className="px-6 py-3 bg-studio-panel-light border border-white/10 hover:bg-white/5 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <Github className="w-4 h-4" /> Code
                </a>
                <a 
                  href={project.demo}
                  className="px-6 py-3 bg-studio-primary text-white rounded-lg font-bold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-studio-primary/20"
                >
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
              </div>
            </div>
          </PluginPanel>
        ))}
      </div>
    </section>
  );
};
