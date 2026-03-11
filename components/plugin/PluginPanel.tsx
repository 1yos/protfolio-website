import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface PluginPanelProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  headerClassName?: string;
  glowColor?: 'primary' | 'highlight' | 'glow';
}

export const PluginPanel = ({ 
  title, 
  children, 
  className, 
  headerClassName,
  glowColor = 'primary' 
}: PluginPanelProps) => {
  const glowStyles = {
    primary: 'border-studio-primary/30 shadow-[0_0_20px_rgba(99,102,241,0.1)]',
    highlight: 'border-studio-highlight/30 shadow-[0_0_20px_rgba(34,211,238,0.1)]',
    glow: 'border-studio-glow/30 shadow-[0_0_20px_rgba(168,85,247,0.1)]',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "glass-panel rounded-xl overflow-hidden flex flex-col",
        glowStyles[glowColor],
        className
      )}
    >
      {title && (
        <div className={cn(
          "bg-studio-panel-light/50 px-4 py-2 border-b border-white/5 flex items-center justify-between",
          headerClassName
        )}>
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 font-mono">
            {title}
          </span>
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
          </div>
        </div>
      )}
      <div className="p-6 flex-1">
        {children}
      </div>
    </motion.div>
  );
};
