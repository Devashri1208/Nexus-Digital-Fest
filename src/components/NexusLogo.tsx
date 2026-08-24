import React, { useState } from 'react';

interface NexusLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showSubtitle?: boolean;
  animated?: boolean;
  className?: string;
  onClick?: () => void;
}

export const NexusLogo: React.FC<NexusLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  animated = false,
  className = '',
  onClick,
}) => {
  const [isGlitching, setIsGlitching] = useState(false);

  const triggerGlitch = () => {
    setIsGlitching(true);
    setTimeout(() => setIsGlitching(false), 600);
  };

  const sizeClasses = {
    sm: {
      text: 'text-xl tracking-widest',
      sub: 'text-[9px] tracking-wider',
      bds: 'text-[8px]',
      gap: 'gap-0.5',
      iconSize: 'w-4 h-4',
    },
    md: {
      text: 'text-3xl tracking-[0.25em]',
      sub: 'text-[10px] tracking-[0.2em]',
      bds: 'text-[9px] tracking-[0.15em]',
      gap: 'gap-1',
      iconSize: 'w-6 h-6',
    },
    lg: {
      text: 'text-5xl md:text-6xl tracking-[0.3em]',
      sub: 'text-xs md:text-sm tracking-[0.3em]',
      bds: 'text-[10px] md:text-xs tracking-[0.25em]',
      gap: 'gap-2',
      iconSize: 'w-8 h-8',
    },
    hero: {
      text: 'text-6xl sm:text-7xl md:text-9xl tracking-[0.3em] font-black',
      sub: 'text-xs sm:text-sm md:text-base tracking-[0.35em] font-mono',
      bds: 'text-[11px] sm:text-xs md:text-sm tracking-[0.3em] font-mono',
      gap: 'gap-3',
      iconSize: 'w-10 h-10',
    },
  }[size];

  return (
    <div
      id="nexus-brand-logo"
      onClick={onClick}
      onMouseEnter={triggerGlitch}
      className={`inline-flex flex-col items-start select-none cursor-pointer group ${sizeClasses.gap} ${className}`}
      role="banner"
      aria-label="Nexus — Jai Hind Digital Nexus, A BDS Initiative"
    >
      {/* Top Cyber Line Indicator */}
      <div className="flex items-center gap-1.5 w-full">
        <span className="h-[2px] w-6 bg-cyan-400/80 group-hover:w-10 transition-all duration-300 shadow-[0_0_8px_#00f2fe]" />
        <span className="h-[2px] w-2 bg-red-500/80 shadow-[0_0_8px_#ff2a5f]" />
        <span className="text-[9px] font-mono text-cyan-400/60 uppercase tracking-widest ml-auto hidden sm:inline-block">
          SYS // JHC
        </span>
      </div>

      {/* Main NEXUS Wordmark with RGB Separation & Glitch */}
      <div className="relative">
        {/* RGB Red Ghost Layer */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 font-display font-extrabold text-red-500/70 select-none pointer-events-none transition-transform duration-200 ${
            isGlitching || animated ? 'translate-x-1 -translate-y-0.5 opacity-90' : 'translate-x-0.5 opacity-40 group-hover:translate-x-1'
          } ${sizeClasses.text}`}
        >
          NEXUS
        </span>

        {/* RGB Cyan Ghost Layer */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 font-display font-extrabold text-cyan-400/70 select-none pointer-events-none transition-transform duration-200 ${
            isGlitching || animated ? '-translate-x-1 translate-y-0.5 opacity-90' : '-translate-x-0.5 opacity-40 group-hover:-translate-x-1'
          } ${sizeClasses.text}`}
        >
          NEXUS
        </span>

        {/* Crisp White Foreground Wordmark */}
        <span
          className={`relative font-display font-extrabold text-white text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-100 to-neutral-300 drop-shadow-[0_2px_12px_rgba(255,255,255,0.2)] ${sizeClasses.text}`}
        >
          NEXUS
        </span>
      </div>

      {/* Brand Identity Sub-Labels */}
      {showSubtitle && (
        <div className="flex flex-col gap-0.5 border-l-2 border-cyan-400/40 pl-2 mt-0.5">
          <div className={`font-mono text-cyan-300/90 font-semibold uppercase ${sizeClasses.sub}`}>
            JAI HIND DIGITAL NEXUS
          </div>
          <div className={`font-mono text-neutral-400 uppercase flex items-center gap-1.5 ${sizeClasses.bds}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            A BDS INITIATIVE
          </div>
        </div>
      )}
    </div>
  );
};
