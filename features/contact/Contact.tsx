'use client';

import React from 'react';
import { PluginPanel } from '@/components/plugin/PluginPanel';
import { Send, User, AtSign, MessageSquare } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 max-w-3xl mx-auto">
      <PluginPanel title="Contact // Signal Input" glowColor="primary">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-display font-bold text-white">Get in <span className="text-studio-primary">Touch</span></h2>
            <p className="text-slate-400">Ready to start a new project or just want to say hi?</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-500 font-mono tracking-widest ml-1">
                  Name
                </label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-studio-primary transition-colors" />
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-studio-primary/50 focus:ring-1 focus:ring-studio-primary/20 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-500 font-mono tracking-widest ml-1">
                  Email
                </label>
                <div className="relative group">
                  <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-studio-primary transition-colors" />
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-studio-primary/50 focus:ring-1 focus:ring-studio-primary/20 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-slate-500 font-mono tracking-widest ml-1">
                Message
              </label>
              <div className="relative group">
                <MessageSquare className="absolute left-3 top-4 w-4 h-4 text-slate-500 group-focus-within:text-studio-primary transition-colors" />
                <textarea 
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-studio-primary/50 focus:ring-1 focus:ring-studio-primary/20 transition-all resize-none"
                />
              </div>
            </div>

            <button className="w-full py-4 bg-studio-primary hover:bg-studio-primary/80 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:shadow-[0_0_30px_rgba(99,102,241,0.4)]">
              Send Signal <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </PluginPanel>
    </section>
  );
};
