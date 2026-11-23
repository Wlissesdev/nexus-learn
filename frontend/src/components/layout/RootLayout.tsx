import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 selection:bg-cyan-500/30 font-sans relative overflow-hidden">
      {/* Background Ambient Lights */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      {/* Glassmorphism Header */}
      <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg rotate-45" />
            <span className="text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              NEXUS LEARN
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-cyan-400 transition-colors">Knowledge Graph</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Learning Paths</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Nexus AI</a>
          </nav>
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs transition-all active:scale-95">
            Connect Neural Link
          </button>
        </div>
      </header>

      <main className="relative z-10 pt-16">
        {children}
      </main>
    </div>
  );
}
