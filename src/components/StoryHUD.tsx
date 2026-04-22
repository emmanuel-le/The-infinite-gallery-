/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Artwork } from '../types';
import { Maximize2, MoveRight, Layers, Volume2, Plus, Minus, Search, Upload } from 'lucide-react';
import { useRef } from 'react';

interface StoryHUDProps {
  artwork: Artwork | null;
  onNext: () => void;
  isAutoTour: boolean;
  onToggleAuto: () => void;
  onSearch: (query: string) => void;
  onUpload: (file: File) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  activeProfile: 'LDAC' | 'BASS_UP' | 'SPATIAL_360';
  onSetProfile: (p: 'LDAC' | 'BASS_UP' | 'SPATIAL_360') => void;
}

export default function StoryHUD({ 
  artwork, onNext, isAutoTour, onToggleAuto, onSearch, onUpload, isMuted, onToggleMute, activeProfile, onSetProfile 
}: StoryHUDProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="fixed inset-0 flex flex-col pointer-events-none z-10 font-sans text-[#e0e0e0]">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-10 border-b border-[#ffffff10] bg-[#0a0a0a]/80 backdrop-blur-sm pointer-events-auto">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)] animate-status-red"></div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white">Artheia Engine v4.2</span>
          </div>
          
          {/* Search Bar */}
          <div className="relative group">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#444] group-focus-within:text-white transition-colors" />
            <input 
              type="text"
              placeholder="SEARCH ARTIFACTS..."
              onChange={(e) => onSearch(e.target.value)}
              className="bg-[#111] border border-[#ffffff10] rounded-full pl-10 pr-4 py-1.5 text-[9px] uppercase tracking-widest outline-none focus:border-white/40 focus:bg-[#1a1a1a] transition-all w-48 md:w-64"
            />
          </div>
        </div>
        
        <nav className="hidden xl:flex space-x-8 text-[11px] uppercase tracking-[0.15em] font-medium text-[#888]">
          <a href="#" className="text-white border-b border-white pb-1">Gallery</a>
          <a href="#" className="hover:text-white transition-colors">Collections</a>
          
          {/* Upload Trigger */}
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer"
          >
            <Upload size={12} />
            <span>Integrate Artifact</span>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onUpload(file);
              }}
            />
          </button>

          <a href="#" className="hover:text-white transition-colors">Story Nodes</a>
        </nav>

        <div className="hidden lg:block px-4 py-1.5 border border-[#ffffff20] rounded-full text-[9px] uppercase tracking-wider">
          8K Rendering Active
        </div>
      </header>

      {/* Main middle area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Narrative */}
        <aside className="w-72 md:w-80 border-r border-[#ffffff10] p-8 md:p-10 flex flex-col justify-between bg-[#080808]/90 backdrop-blur-sm pointer-events-auto overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div 
              key={artwork?.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex flex-col h-full"
            >
              <div>
                <div className="text-[#666] text-[10px] uppercase tracking-[0.2em] mb-4">Current Narrative</div>
                <h1 className="text-4xl font-serif italic text-white leading-tight mb-6">{artwork?.title || "Initializing..."}</h1>
                <p className="text-[#999] text-sm leading-relaxed mb-8">
                  {artwork?.description}
                </p>
                
                <div className="space-y-4">
                  <div className="p-4 bg-[#111] border border-[#ffffff08] rounded flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#222] rounded flex items-center justify-center text-xs italic">
                      {artwork?.id.slice(0, 2).toUpperCase() || "00"}
                    </div>
                    <div>
                      <div className="text-xs text-white">Active Fragment</div>
                      <div className="text-[10px] text-[#555] uppercase tracking-tight">Syncing... 100%</div>
                    </div>
                  </div>
                  
                  <div className="p-4 border border-[#ffffff08] rounded bg-white/5">
                    <div className="text-[10px] text-[#666] uppercase tracking-widest mb-2">Internal Script</div>
                    <p className="text-xs text-[#aaa] italic leading-relaxed">
                      "{artwork?.fiction}"
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                 <button 
                  onClick={onNext}
                  className="w-full flex items-center justify-between p-4 border border-[#ffffff10] rounded hover:bg-white hover:text-black transition-all group"
                 >
                    <span className="text-[10px] uppercase tracking-[0.2em]">Next Artifact</span>
                    <MoveRight size={16} className="group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
            </motion.div>
          </AnimatePresence>

          <footer className="mt-8 pt-8 border-t border-[#ffffff05]">
             <div className="text-[9px] text-[#444] leading-relaxed uppercase tracking-widest">
                Kernel: C++ Source v4.2<br />
                Build: Production-Final
             </div>
          </footer>
        </aside>

        {/* Center UI Overlays for the Scene */}
        <div className="flex-1 relative flex items-center justify-center p-12 overflow-hidden">
          <div className="absolute top-10 left-10 text-[9px] text-[#333] uppercase tracking-[0.5em] vertical-rl rotate-180">
            Spatial Depth Mapping Active
          </div>
          
          {/* Viewport indicators */}
          <div className="absolute inset-20 border border-[#ffffff05] rounded-sm -z-10" />
          <div className="absolute inset-10 border border-[#ffffff03] rounded-sm -z-10" />

          {/* Floating Zoom Controls */}
          <div className="absolute top-8 right-8 flex flex-col space-y-4 pointer-events-auto">
            <button className="w-10 h-10 border border-[#ffffff20] flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-white hover:text-black transition-colors">
              <Plus size={16} />
            </button>
            <button className="w-10 h-10 border border-[#ffffff20] flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-white hover:text-black transition-colors">
              <Minus size={16} />
            </button>
          </div>

          <div className="absolute bottom-10 right-10 text-[9px] text-[#333] uppercase tracking-[0.5em]">
            Scale 1.42x
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="h-20 bg-[#0a0a0a] border-t border-[#ffffff10] flex items-center px-10 justify-between text-[10px] tracking-[0.2em] uppercase text-[#555] pointer-events-auto">
        <div className="flex items-center gap-8">
          <div>Latency: 2.4ms / 60fps</div>
          <button 
            onClick={onToggleMute}
            className={`flex items-center gap-2 transition-colors ${!isMuted ? 'text-white' : 'text-[#444] hover:text-[#666]'}`}
          >
            {isMuted ? <Volume2 size={14} className="opacity-40" /> : <Volume2 size={14} className="animate-pulse" />}
            <span>{isMuted ? 'Audio Offline' : 'Audio Live'}</span>
          </button>
        </div>
        <div className="hidden lg:flex space-x-12">
          <div className="flex items-center gap-4 border-r border-[#ffffff10] pr-12">
            <span className="text-[8px] text-[#444]">Audio Processing:</span>
            {(['LDAC', 'BASS_UP', 'SPATIAL_360'] as const).map(p => (
              <button
                key={p}
                onClick={() => onSetProfile(p)}
                className={`transition-colors hover:text-white ${activeProfile === p ? 'text-white' : 'text-[#444]'}`}
              >
                {p.replace('_', ' ')}
              </button>
            ))}
          </div>
          <div>Buffer: 32-bit Float</div>
          <div>System: Independent</div>
        </div>
        <div className="flex items-center space-x-4">
          <span className={isAutoTour ? 'text-white' : 'text-[#444]'}>Automatic Journey</span>
          <button 
            onClick={onToggleAuto}
            className="w-10 h-5 bg-[#222] rounded-full relative transition-colors"
          >
            <motion.div 
              animate={{ x: isAutoTour ? 20 : 0 }}
              className="absolute top-1 left-1 w-3 h-3 bg-white rounded-full"
            />
          </button>
        </div>
      </footer>
    </div>
  );
}
