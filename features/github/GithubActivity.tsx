'use client';

import React, { useEffect, useState } from 'react';
import { PluginPanel } from '@/components/plugin/PluginPanel';
import { LEDMeter } from '@/components/plugin/LEDMeter';
import { GitBranch, GitCommit, GitPullRequest, Star } from 'lucide-react';

const githubStats = [
  { label: 'Commits', value: 850, icon: GitCommit, color: 'primary' },
  { label: 'PRs', value: 120, icon: GitPullRequest, color: 'highlight' },
  { label: 'Stars', value: 45, icon: Star, color: 'glow' },
  { label: 'Branches', value: 28, icon: GitBranch, color: 'primary' },
];

export const GithubActivity = () => {
  const [opacities, setOpacities] = useState<number[]>([]);

  useEffect(() => {
    // Generate random opacities only on the client to avoid hydration mismatch
    setOpacities(Array.from({ length: 52 }, () => 0.2 + Math.random() * 0.8));
  }, []);

  return (
    <section id="github" className="py-20 px-4 max-w-7xl mx-auto">
      <PluginPanel title="GitHub // Activity Stream" glowColor="glow">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {githubStats.map((stat) => (
            <div key={stat.label} className="p-6 bg-black/20 rounded-xl border border-white/5 flex flex-col items-center gap-4">
              <div className="flex items-center justify-between w-full">
                <stat.icon className="w-5 h-5 text-slate-500" />
                <span className="text-xl font-mono font-bold text-white">{stat.value}</span>
              </div>
              <LEDMeter value={Math.min(stat.value / 10, 100)} segments={10} color={stat.color as any} orientation="horizontal" />
              <span className="text-[10px] uppercase font-bold text-slate-500 font-mono tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-4 bg-studio-panel-light/20 rounded-lg border border-white/5 flex items-center justify-center gap-4">
          <div className="flex gap-1">
            {Array.from({ length: 52 }).map((_, i) => (
              <div 
                key={i} 
                className="w-2 h-2 rounded-sm bg-studio-glow/20 transition-opacity duration-500"
                style={{ opacity: opacities[i] ?? 0.1 }}
              />
            ))}
          </div>
          <span className="text-[9px] font-mono text-slate-500 uppercase">Contribution Heatmap // Active</span>
        </div>
      </PluginPanel>
    </section>
  );
};
