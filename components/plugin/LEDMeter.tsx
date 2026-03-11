'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LEDMeterProps {
  value: number; // 0 to 100
  segments?: number;
  label?: string;
  orientation?: 'vertical' | 'horizontal';
  color?: 'primary' | 'highlight' | 'glow';
}

export const LEDMeter = ({
  value,
  segments = 12,
  label,
  orientation = 'vertical',
  color = 'primary'
}: LEDMeterProps) => {
  const activeSegments = Math.round((value / 100) * segments);
  
  const colors = {
    primary: 'bg-studio-primary shadow-[0_0_8px_rgba(99,102,241,0.6)]',
    highlight: 'bg-studio-highlight shadow-[0_0_8px_rgba(34,211,238,0.6)]',
    glow: 'bg-studio-glow shadow-[0_0_8px_rgba(168,85,247,0.6)]',
  };

  return (
    <div className={cn(
      "flex gap-2 items-center",
      orientation === 'vertical' ? "flex-col h-full" : "flex-row w-full"
    )}>
      {label && (
        <span className="text-[9px] uppercase font-bold text-slate-500 font-mono">
          {label}
        </span>
      )}
      <div className={cn(
        "flex gap-1 p-1 bg-black/40 rounded-sm border border-white/5",
        orientation === 'vertical' ? "flex-col-reverse h-32 w-4" : "flex-row w-full h-4"
      )}>
        {Array.from({ length: segments }).map((_, i) => {
          const isActive = i < activeSegments;
          const isHigh = i > segments * 0.8;
          const isMid = i > segments * 0.5 && i <= segments * 0.8;
          
          return (
            <motion.div
              key={i}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0.1,
                scale: isActive ? 1 : 0.95,
              }}
              className={cn(
                "flex-1 rounded-[1px]",
                isActive ? (
                  isHigh ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]' :
                  isMid ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]' :
                  colors[color]
                ) : 'bg-white/5'
              )}
            />
          );
        })}
      </div>
    </div>
  );
};
