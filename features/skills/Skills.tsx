'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PluginPanel } from '@/components/plugin/PluginPanel';
import { RotaryKnob } from '@/components/plugin/RotaryKnob';
import { LEDMeter } from '@/components/plugin/LEDMeter';

const skills = [
  { name: 'React', level: 95, color: '#6366F1' },
  { name: 'Next.js', level: 92, color: '#22D3EE' },
  { name: 'TypeScript', level: 90, color: '#A855F7' },
  { name: 'Tailwind', level: 98, color: '#10B981' },
  { name: 'Zustand', level: 85, color: '#F59E0B' },
  { name: 'Framer Motion', level: 88, color: '#EC4899' },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 max-w-7xl mx-auto">
      <PluginPanel title="Skill Console // Mixing Board" glowColor="primary">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Mixing Section */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
              {skills.map((skill) => (
                <div key={skill.name} className="flex flex-col items-center gap-6 p-4 bg-black/20 rounded-xl border border-white/5">
                  <LEDMeter value={skill.level} segments={15} color="primary" />
                  <RotaryKnob 
                    label={skill.name} 
                    value={skill.level} 
                    size={64} 
                    color={skill.color} 
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Master Section */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="p-6 bg-studio-panel-light/30 rounded-xl border border-white/10 space-y-6">
              <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest">
                Master Output
              </h3>
              <div className="flex justify-between items-end h-48 gap-4">
                <LEDMeter label="L" value={85} segments={20} color="highlight" />
                <LEDMeter label="R" value={82} segments={20} color="highlight" />
                <div className="flex-1 flex flex-col justify-center items-center gap-4">
                  <RotaryKnob label="Master" value={80} size={100} color="#6366F1" />
                </div>
              </div>
              <div className="pt-4 border-t border-white/5">
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>CPU LOAD</span>
                  <span className="text-studio-highlight">12%</span>
                </div>
                <div className="w-full h-1 bg-white/5 mt-1 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: '12%' }}
                    className="h-full bg-studio-highlight"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </PluginPanel>
    </section>
  );
};
