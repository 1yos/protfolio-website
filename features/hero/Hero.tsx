'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PluginPanel } from '@/components/plugin/PluginPanel';
import { RotaryKnob } from '@/components/plugin/RotaryKnob';
import { ChevronRight, Download, Mail } from 'lucide-react';

export const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="hero" className="min-h-[80vh] flex items-center justify-center px-4 py-20 relative">
      {/* Background Waveform Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-0 w-full h-px bg-studio-primary/50 shadow-[0_0_20px_rgba(99,102,241,0.5)]" />
        {mounted && Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              height: [20, 100, 40, 120, 20],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.1
            }}
            className="absolute bottom-1/2 w-1 bg-studio-primary/30"
            style={{ left: `${i * 5}%` }}
          />
        ))}
      </div>

      <PluginPanel className="max-w-4xl w-full" glowColor="highlight">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-2"
            >
              <h2 className="text-studio-highlight font-mono text-sm tracking-widest uppercase font-bold">
                // SYSTEM_INITIALIZED
              </h2>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight">
                Yoseph <span className="text-studio-primary">Abebe</span>
              </h1>
              <p className="text-xl text-slate-400 font-medium max-w-lg">
                Frontend Engineer building scalable, high-performance web applications with a focus on interactive experiences.
              </p>
            </motion.div>

            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 bg-studio-primary hover:bg-studio-primary/80 text-white rounded-lg font-bold flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] group">
                View Projects <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-6 py-3 bg-studio-panel-light border border-white/10 hover:bg-white/5 text-white rounded-lg font-bold flex items-center gap-2 transition-all">
                <Download className="w-4 h-4" /> Resume
              </button>
              <button className="px-6 py-3 bg-transparent border border-studio-highlight/30 text-studio-highlight hover:bg-studio-highlight/10 rounded-lg font-bold flex items-center gap-2 transition-all">
                <Mail className="w-4 h-4" /> Contact
              </button>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-center md:justify-end">
            <div className="grid grid-cols-2 gap-6">
              <RotaryKnob label="Performance" value={98} size={80} color="#22D3EE" />
              <RotaryKnob label="Scalability" value={92} size={80} color="#A855F7" />
              <RotaryKnob label="UX/UI" value={95} size={80} color="#6366F1" />
              <RotaryKnob label="Latency" value={15} size={80} color="#EF4444" />
            </div>
          </div>
        </div>
      </PluginPanel>
    </section>
  );
};
