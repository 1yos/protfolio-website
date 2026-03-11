'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface RotaryKnobProps {
  label: string;
  value: number;
  maxValue?: number;
  color?: string;
  size?: number;
  onChange?: (val: number) => void;
}

export const RotaryKnob = ({
  label,
  value,
  maxValue = 100,
  color = '#6366F1',
  size = 60,
  onChange
}: RotaryKnobProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const knobRef = useRef<HTMLDivElement>(null);
  
  // Map value (0-maxValue) to rotation (-135 to 135 degrees)
  const rotation = (value / maxValue) * 270 - 135;
  
  return (
    <div className="flex flex-col items-center gap-2 group">
      <div 
        className="relative cursor-ns-resize"
        style={{ width: size, height: size }}
      >
        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-studio-panel-light knob-shadow" />
        
        {/* Progress Ring (SVG) */}
        <svg className="absolute inset-0 -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={(size / 2) - 4}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeDasharray={Math.PI * (size - 8)}
            strokeDashoffset={Math.PI * (size - 8) * (1 - (value / maxValue) * 0.75)}
            className="opacity-20 group-hover:opacity-40 transition-opacity"
            style={{ transform: 'rotate(135deg)', transformOrigin: 'center' }}
          />
        </svg>

        {/* The Knob */}
        <motion.div
          animate={{ rotate: rotation }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="absolute inset-2 rounded-full bg-gradient-to-br from-studio-panel-light to-studio-panel shadow-lg flex items-center justify-center border border-white/5"
        >
          {/* Indicator Line */}
          <div className="absolute top-1 w-0.5 h-2 bg-white rounded-full shadow-[0_0_5px_rgba(255,255,255,0.5)]" />
          
          {/* Center Dot */}
          <div className="w-1 h-1 rounded-full bg-white/20" />
        </motion.div>

        {/* Value Tooltip */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-studio-panel-light px-2 py-0.5 rounded text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10">
          {Math.round(value)}%
        </div>
      </div>
      
      <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 font-mono">
        {label}
      </span>
    </div>
  );
};
