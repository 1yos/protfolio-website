'use client';

import React from 'react';
import { PluginPanel } from '@/components/plugin/PluginPanel';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const perfData = [
  { name: 'FCP', value: 0.8, target: 1.8, unit: 's' },
  { name: 'LCP', value: 1.2, target: 2.5, unit: 's' },
  { name: 'CLS', value: 0.05, target: 0.1, unit: '' },
  { name: 'TBT', value: 120, target: 300, unit: 'ms' },
];

const architectureData = [
  { name: 'Monolith', size: 450 },
  { name: 'Modular', size: 280 },
  { name: 'Optimized', size: 120 },
];

export const Engineering = () => {
  return (
    <section id="engineering" className="py-20 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <PluginPanel title="Performance Metrics // Analyzer" glowColor="highlight">
          <div className="space-y-6">
            <p className="text-sm text-slate-400 font-mono">
              Real-time analysis of Core Web Vitals and bundle optimization.
            </p>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={perfData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    stroke="#94a3b8" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <Tooltip 
                    cursor={{ fill: '#ffffff05' }}
                    contentStyle={{ backgroundColor: '#111827', border: '1px solid #ffffff10', borderRadius: '8px' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {perfData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.value < entry.target ? '#22D3EE' : '#EF4444'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </PluginPanel>

        <PluginPanel title="Architecture // Bundle Size" glowColor="glow">
          <div className="space-y-6">
            <p className="text-sm text-slate-400 font-mono">
              Impact of modular architecture on initial JS payload.
            </p>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={architectureData}>
                  <defs>
                    <linearGradient id="colorSize" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#A855F7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', border: '1px solid #ffffff10', borderRadius: '8px' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="size" 
                    stroke="#A855F7" 
                    fillOpacity={1} 
                    fill="url(#colorSize)" 
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </PluginPanel>
      </div>
    </section>
  );
};
