import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, Layers, Cpu, Activity, Sparkles, Terminal } from 'lucide-react';

interface HeroSectionProps {
  onEnter: () => void;
  onExploreEvents: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onEnter, onExploreEvents }) => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealed(true);
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  const heroModules = [
    {
      num: '01',
      title: 'Create',
    },
    {
      num: '02',
      title: 'Compete',
    },
    {
      num: '03',
      title: 'Learn',
    },
    {
      num: '04',
      title: 'Connect',
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-center items-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden digital-grid"
    >
      {/* Ambient Elegant Dark Blur Pools */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Left Vertical Telemetry Anchor (Desktop) */}
      <div className="hidden xl:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col items-center space-y-4 pointer-events-none z-20">
        <div className="node"></div>
        <div className="h-28 w-[1px] bg-gradient-to-b from-cyan-400 to-transparent"></div>
        <div className="vertical-label uppercase font-mono">DIGITAL STRATEGY • BDS</div>
      </div>

      {/* Right Vertical Telemetry Anchor (Desktop) */}
      <div className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-center space-y-4 pointer-events-none z-20">
        <div className="vertical-label uppercase font-mono">JAI HIND COLLEGE • MUMBAI</div>
        <div className="h-28 w-[1px] bg-gradient-to-t from-red-500 to-transparent"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#FF0000]"></div>
      </div>

      {/* Main Core Identity Container */}
      <div
        className={`relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto w-full transition-all duration-700 ${
          revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {/* Top Eyebrow Tag */}
        <div className="text-[11px] sm:text-xs uppercase tracking-[0.5em] text-cyan-400 font-mono mb-4 flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>JAI HIND COLLEGE PRESENTS</span>
        </div>

        {/* Monumental RGB Title */}
        <div className="relative select-none my-2">
          <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[130px] leading-none font-black tracking-tight rgb-text font-display">
            NEXUS
          </h1>
        </div>

        {/* Slogan */}
        <p className="text-base sm:text-lg md:text-xl font-light tracking-[0.4em] text-white/90 uppercase mt-4 mb-3 font-sans">
          Where Ideas Connect
        </p>

        {/* Sub-Pillars Strip */}
        <p className="text-xs sm:text-sm font-mono text-neutral-400 tracking-[0.2em] uppercase mb-8">
          <span className="text-cyan-400">Digital</span> • <span className="text-white">Creative</span> • <span className="text-blue-400">Strategic</span>
        </p>

        {/* High-Contrast Elegant Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mx-auto mb-14">
          <button
            id="hero-cta-enter"
            onClick={onEnter}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-mono font-bold tracking-widest text-black uppercase bg-cyan-400 hover:bg-cyan-300 transition-all duration-200 shadow-[0_0_20px_rgba(0,255,255,0.4)] active:scale-95 group"
          >
            <span>ENTER THE NEXUS</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            id="hero-cta-events"
            onClick={onExploreEvents}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-mono uppercase tracking-widest text-white hover:text-cyan-400 bg-black/60 hover:bg-black/80 border border-white/20 hover:border-cyan-400 transition-all duration-200 active:scale-95 group backdrop-blur-sm"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>EXPLORE EVENTS</span>
          </button>
        </div>

        {/* 4-Column Module Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mt-4 text-left">
          {heroModules.map((module) => {
            const isCreate = module.title.toLowerCase() === 'create';
            const isCompete = module.title.toLowerCase() === 'compete';
            const isLearn = module.title.toLowerCase() === 'learn';
            const isConnect = module.title.toLowerCase() === 'connect';
            const isClickable = isCreate || isCompete || isLearn || isConnect;

            const handleClick = () => {
              let targetId = '';
              if (isCreate) {
                targetId = 'archives';
              } else if (isCompete) {
                targetId = 'events';
              } else if (isLearn) {
                targetId = 'ecosystem';
              } else if (isConnect) {
                targetId = 'contact';
              }

              if (targetId) {
                const el = document.getElementById(targetId);
                if (el) {
                  const navOffset = 80;
                  const elementPosition = el.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - navOffset;
                  window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth',
                  });
                }
              }
            };

            return (
              <div
                key={module.num}
                onClick={isClickable ? handleClick : undefined}
                className={`module-card p-6 relative group overflow-hidden rounded-none flex flex-col justify-between min-h-[140px] ${
                  isClickable ? 'cursor-pointer' : ''
                }`}
              >
                <div className="absolute top-0 right-0 p-3 text-[10px] text-white/30 font-mono">
                  {module.num}
                </div>

                {/* Minimal Abstract Geometric Glyph */}
                <div className="w-8 h-8 flex items-center justify-center text-neutral-400 group-hover:text-cyan-400 transition-all duration-500 transform group-hover:scale-110">
                  {isCreate && (
                    /* Abstract 4-Point Creative Spark / Diamond Construct */
                    <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6 stroke-current transition-transform duration-700 group-hover:rotate-45">
                      <polygon points="16,3 20,12 29,16 20,20 16,29 12,20 3,16 12,12" strokeWidth="1.2" strokeLinejoin="round" />
                      <circle cx="16" cy="16" r="2" className="fill-current" />
                    </svg>
                  )}
                  {isCompete && (
                    /* Abstract Concentric Target & Precision Reticle */
                    <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6 stroke-current transition-transform duration-700 group-hover:rotate-90">
                      <circle cx="16" cy="16" r="11" strokeWidth="1.2" strokeDasharray="3 3" />
                      <circle cx="16" cy="16" r="6" strokeWidth="1.2" />
                      <line x1="16" y1="2" x2="16" y2="7" strokeWidth="1.2" />
                      <line x1="16" y1="25" x2="16" y2="30" strokeWidth="1.2" />
                      <line x1="2" y1="16" x2="7" y2="16" strokeWidth="1.2" />
                      <line x1="25" y1="16" x2="30" y2="16" strokeWidth="1.2" />
                      <circle cx="16" cy="16" r="1.5" className="fill-current" />
                    </svg>
                  )}
                  {isLearn && (
                    /* Abstract Knowledge Nexus / Tiered Data Hex Prism */
                    <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6 stroke-current transition-transform duration-700 group-hover:-translate-y-0.5">
                      <polygon points="16,4 27,10 27,22 16,28 5,22 5,10" strokeWidth="1.2" strokeLinejoin="round" />
                      <line x1="16" y1="4" x2="16" y2="28" strokeWidth="1" strokeDasharray="2 2" />
                      <polyline points="5,10 16,16 27,10" strokeWidth="1.2" />
                      <circle cx="16" cy="16" r="1.5" className="fill-current" />
                    </svg>
                  )}
                  {isConnect && (
                    /* Minimal Constellation / Interconnected Node Mesh */
                    <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6 stroke-current transition-all duration-700">
                      <line x1="8" y1="22" x2="16" y2="8" strokeWidth="1.2" />
                      <line x1="16" y1="8" x2="24" y2="22" strokeWidth="1.2" />
                      <line x1="8" y1="22" x2="24" y2="22" strokeWidth="1.2" strokeDasharray="2 2" />
                      <circle cx="16" cy="8" r="2.5" className="fill-current" />
                      <circle cx="8" cy="22" r="2.5" strokeWidth="1.2" />
                      <circle cx="24" cy="22" r="2.5" strokeWidth="1.2" />
                    </svg>
                  )}
                </div>

                <div className="pt-2">
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold font-mono tracking-widest uppercase text-white group-hover:text-cyan-400 transition-colors">
                    {module.title}
                  </h3>
                </div>

                {/* Bottom Expanding Cyan Accent Line */}
                <div className="mt-4 h-[1px] w-0 bg-cyan-400 transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

