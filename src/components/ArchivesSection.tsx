import React, { useState } from 'react';
import { ARCHIVES } from '../data/nexusData';
import { ArchiveItem } from '../types';
import { Image, Maximize2, Sparkles, Filter, X, Film, Eye } from 'lucide-react';

export const ArchivesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeItem, setActiveItem] = useState<ArchiveItem | null>(null);

  const categories = [
    { label: 'ALL MEDIA', value: 'ALL' },
    { label: 'HIGHLIGHTS', value: 'HIGHLIGHTS' },
    { label: 'COMPETITIONS', value: 'COMPETITIONS' },
    { label: 'POSTERS & IDENTITY', value: 'POSTERS' },
    { label: 'MOMENTS', value: 'MOMENTS' },
    { label: 'CREATIVE', value: 'CREATIVE' },
  ];

  const filteredArchives = selectedCategory === 'ALL'
    ? ARCHIVES
    : ARCHIVES.filter(a => a.category === selectedCategory);

  return (
    <section
      id="archives"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#050505] overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 digital-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-mono text-cyan-400 uppercase tracking-[0.2em] mb-3">
              <span className="w-2 h-[1px] bg-cyan-400" />
              <span>SECTION 09 // VISUAL MEMORY VAULT</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight uppercase">
              NEXUS <span className="rgb-text">ARCHIVES</span>
            </h2>
          </div>
          <div className="max-w-md text-xs font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">
            Relive the inception, moments, strategy war-rooms, and visual milestones of the Nexus ecosystem.
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-3.5 py-1.5 text-xs font-mono tracking-widest uppercase transition-all whitespace-nowrap border ${
                  isSelected
                    ? 'bg-cyan-400 text-black font-bold shadow-[0_0_12px_rgba(0,255,255,0.4)] border-cyan-400'
                    : 'bg-black/60 border-white/10 text-neutral-400 hover:text-white hover:border-white/30'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArchives.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="module-card p-6 min-h-[280px] flex flex-col justify-between group cursor-pointer overflow-hidden transition-all duration-300"
            >
              {/* Top Accent */}
              <div className="flex items-center justify-between z-10">
                <span className="px-2.5 py-0.5 bg-black border border-white/10 text-[9px] font-mono text-cyan-300 font-bold uppercase tracking-widest">
                  {item.badge}
                </span>
                <span className="text-[10px] font-mono text-neutral-500">{item.year}</span>
              </div>

              {/* Center Cyber Graphic */}
              <div className="my-auto py-8 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-black border border-white/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400 transition-all duration-300 shadow-[0_0_20px_rgba(0,255,255,0.2)]">
                  <Film className="w-7 h-7" />
                </div>
                <div className="text-[9px] font-mono text-neutral-500 mt-3 uppercase tracking-widest">
                  CLICK TO INSPECT RECORD
                </div>
              </div>

              {/* Bottom Caption Info */}
              <div className="z-10 pt-4 border-t border-white/10">
                <h3 className="text-lg font-display font-bold text-white group-hover:text-cyan-300 transition-colors mb-1 uppercase">
                  {item.title}
                </h3>
                <p className="text-xs font-sans text-neutral-400 line-clamp-2">
                  {item.caption}
                </p>
              </div>

              {/* Hover overlay hint */}
              <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Emotional Hook Banner */}
        <div className="mt-12 text-center p-8 bg-black/80 border border-white/10">
          <div className="text-lg sm:text-xl font-display font-bold text-white mb-2 uppercase tracking-wide">
            “I WISH I HAD BEEN THERE.” → <span className="rgb-text">“I’M NOT MISSING THE NEXT ONE.”</span>
          </div>
          <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
            Be part of the defining student digital strategy movement in Mumbai.
          </p>
        </div>

      </div>

      {/* Lightbox / Media Inspect Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-xl bg-[#0a0a0a] border border-cyan-400/40 p-6 sm:p-8 text-left shadow-[0_0_50px_rgba(0,255,255,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 p-2 bg-black border border-white/10 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 bg-black border border-cyan-400/40 text-cyan-300 text-[10px] font-mono font-bold uppercase tracking-widest">
                {activeItem.badge}
              </span>
              <span className="text-xs font-mono text-neutral-400">{activeItem.year}</span>
            </div>

            <h3 className="text-2xl font-display font-bold text-white mb-3 uppercase tracking-wide">
              {activeItem.title}
            </h3>

            <div className="p-12 bg-black border border-white/10 flex flex-col items-center justify-center text-center my-6">
              <Film className="w-12 h-12 text-cyan-400 mb-3 animate-pulse" />
              <div className="text-xs font-mono text-cyan-300 font-bold uppercase tracking-widest">
                MEDIA ASSET ARCHIVE // {activeItem.id}
              </div>
              <div className="text-[10px] font-mono text-neutral-500 mt-1 uppercase tracking-widest">
                AUTHENTIC NEXUS DIGITAL MEDIA REEL [JAI HIND COLLEGE]
              </div>
            </div>

            <p className="text-sm font-sans text-neutral-300 leading-relaxed mb-6">
              {activeItem.caption}
            </p>

            <button
              onClick={() => setActiveItem(null)}
              className="w-full py-2.5 bg-black border border-white/20 hover:border-cyan-400 text-xs font-mono text-white tracking-widest uppercase"
            >
              CLOSE ARCHIVE INSPECTOR
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
