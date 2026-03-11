'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Hero } from '@/features/hero/Hero';
import { Skills } from '@/features/skills/Skills';
import { Projects } from '@/features/projects/Projects';
import { Engineering } from '@/features/engineering/Engineering';
import { GithubActivity } from '@/features/github/GithubActivity';
import { Contact } from '@/features/contact/Contact';
import { useStudioStore } from '@/store/use-studio-store';
import { Power, Settings, Activity, Volume2 } from 'lucide-react';

export default function Page() {
  const { isPowerOn, togglePower, masterVolume, setMasterVolume } = useStudioStore();

  return (
    <main className="relative">
      {/* Background Grid Overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Top Navigation Bar (Studio Style) */}
      <header className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/5 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-studio-primary rounded flex items-center justify-center font-display font-bold text-white">
              DS
            </div>
            <span className="font-display font-bold text-white tracking-tight hidden sm:block">
              DevStudio <span className="text-studio-primary">v2.5</span>
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-1">
            {['Hero', 'Skills', 'Projects', 'Engineering', 'Github', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-3 py-1 text-[10px] uppercase font-bold text-slate-400 hover:text-white hover:bg-white/5 rounded transition-all tracking-widest"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3 px-4 py-1.5 bg-black/40 rounded-full border border-white/5">
            <Volume2 className="w-3 h-3 text-slate-500" />
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={masterVolume}
              onChange={(e) => setMasterVolume(parseInt(e.target.value))}
              className="w-20 h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-studio-primary"
            />
            <span className="text-[10px] font-mono text-studio-primary w-6">{masterVolume}%</span>
          </div>

          <button 
            onClick={togglePower}
            className={`p-2 rounded-full border transition-all ${
              isPowerOn 
                ? 'bg-studio-primary/20 border-studio-primary text-studio-primary shadow-[0_0_15px_rgba(99,102,241,0.4)]' 
                : 'bg-white/5 border-white/10 text-slate-600'
            }`}
          >
            <Power className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className={`transition-all duration-700 pt-16 ${isPowerOn ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.98] pointer-events-none grayscale'}`}>
        <Hero />
        <Skills />
        <Projects />
        <Engineering />
        <GithubActivity />
        <Contact />
      </div>

      {/* Footer Status Bar */}
      <footer className="fixed bottom-0 left-0 w-full z-50 glass-panel border-t border-white/5 px-6 py-2 flex items-center justify-between text-[9px] font-mono uppercase tracking-widest text-slate-500">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${isPowerOn ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
            <span>{isPowerOn ? 'System Online' : 'System Offline'}</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5">
            <Activity className="w-3 h-3" />
            <span>Buffer: 256ms</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span>Sample Rate: 48kHz</span>
          <span className="hidden sm:inline">Bit Depth: 24-bit</span>
          <span className="text-studio-primary">© 2026 DevStudio</span>
        </div>
      </footer>

      {/* Global Effects */}
      {isPowerOn && (
        <div className="fixed inset-0 pointer-events-none z-[-1]">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-studio-primary/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-studio-glow/10 blur-[120px] rounded-full" />
        </div>
      )}
    </main>
  );
}
