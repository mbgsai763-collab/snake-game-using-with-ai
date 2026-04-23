import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2, Headphones } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 font-sans">
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Gamepad2 className="text-cyan-400" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold font-mono tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 filter drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">
              NEON_SNAKE
            </h1>
            <p className="text-xs font-mono text-cyan-600/80 tracking-widest uppercase">System v1.0</p>
          </div>
        </div>
      </header>

      <main className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-center">
        <div className="w-full max-w-md flex-shrink-0">
          <SnakeGame />
        </div>
        
        <div className="w-full max-w-sm flex flex-col gap-6 lg:mt-12">
          <div className="flex items-center gap-2 border-b border-fuchsia-500/20 pb-2">
            <Headphones size={18} className="text-fuchsia-400" />
            <h2 className="text-sm font-mono tracking-widest text-fuchsia-400 uppercase">Audio Subsystem</h2>
          </div>
          <MusicPlayer />
          
          <div className="mt-8 p-4 bg-black/40 border border-slate-800 rounded-xl font-mono text-xs text-slate-400">
            <h3 className="text-slate-300 font-bold mb-2 uppercase tracking-wide">Terminal Details</h3>
            <ul className="space-y-1 opacity-80">
              <li>&gt; RUNNING: SNAKE.EXE</li>
              <li>&gt; AUDIO: AI_GENERATED_DEMOS</li>
              <li>&gt; ENVIRONMENT: DARK NEON UI</li>
            </ul>
          </div>
        </div>
      </main>
      
      <footer className="mt-auto pt-16 pb-4 w-full text-center">
        <p className="text-xs font-mono text-cyan-900 uppercase tracking-widest">
          AI Synth Generation <span className="mx-2">|</span> 2084 Cyberspace
        </p>
      </footer>
    </div>
  );
}
