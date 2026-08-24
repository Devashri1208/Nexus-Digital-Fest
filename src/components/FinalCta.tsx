import React, { useState } from 'react';
import { ArrowRight, Sparkles, Zap, Terminal } from 'lucide-react';
import { NexusLogo } from './NexusLogo';

interface FinalCtaProps {
  onEnter: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onEnter }) => {
  const [glitchState, setGlitchState] = useState(false);

  const triggerGlitch = () => {
    setGlitchState(true);
    setTimeout(() => setGlitchState(false), 500);
  };

  return (
    <section
      id="final-cta"
      className="relative py-36 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#050505] overflow-hidden text-center"
      onMouseEnter={triggerGlitch}
    >
      {/* Ambient Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Cyber Grid Overlay */}
      <div className="absolute inset-0 digital-grid opacity-60 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Subtle Cyber Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/90 border border-cyan-400/40 text-[10px] font-mono text-cyan-300 uppercase tracking-[0.2em] mb-8 shadow-[0_0_15px_rgba(0,255,255,0.2)]">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
          <span>SYS.TERMINAL // FINAL BROADCAST</span>
        </div>

        {/* Large Kinetic Typography */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black text-white tracking-tight leading-[1.05] uppercase mb-8">
          DON’T JUST WATCH <br />
          <span className="rgb-text">
            THE FUTURE.
          </span>{' '}
          <br />
          <span className="relative inline-block text-white mt-2">
            BE PART OF IT.
            <span className="absolute -bottom-3 left-0 right-0 h-[2px] bg-cyan-400 shadow-[0_0_20px_#00ffff]" />
          </span>
        </h2>

        <p className="text-base sm:text-xl font-mono text-neutral-300 max-w-2xl mx-auto mb-12 tracking-wide uppercase">
          Where student digital strategy, creative execution, and industry innovation collide.
        </p>

        {/* Big Action CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <button
            id="final-enter-btn"
            onClick={onEnter}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-3 px-10 py-5 text-sm sm:text-base font-mono font-extrabold tracking-widest text-black uppercase bg-cyan-400 hover:bg-cyan-300 border border-cyan-200 shadow-[0_0_40px_rgba(0,255,255,0.5)] hover:shadow-[0_0_60px_rgba(0,255,255,0.8)] active:scale-95 transition-all duration-300 group"
          >
            <span>ENTER THE NEXUS</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        {/* Subtle Cyber Hash Details */}
        <div className="mt-16 text-[10px] font-mono text-neutral-500 flex items-center justify-center gap-4 uppercase tracking-widest">
          <span>LAT: 18.9322° N, LON: 72.8264° E</span>
          <span>•</span>
          <span>JAI HIND COLLEGE MUMBAI</span>
          <span>•</span>
          <span>BDS INITIATIVE</span>
        </div>

      </div>
    </section>
  );
};
