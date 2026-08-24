import React, { useState } from 'react';
import { Compass, Swords, GraduationCap, ArrowRight, AlertCircle, Sparkles, Terminal, ShieldCheck } from 'lucide-react';

interface PassesSectionProps {
  onNavigateToEvents?: () => void;
}

export const PassesSection: React.FC<PassesSectionProps> = ({ onNavigateToEvents }) => {
  const [activePathway, setActivePathway] = useState<number>(0);

  const pathways = [
    {
      id: 'explore',
      number: '01',
      title: 'EXPLORE',
      tag: 'OPEN ATTENDANCE',
      description: 'Attend Nexus, discover showcases, talks, and open festival experiences.',
      cta: 'REGISTER',
      action: () => {
        const eventsEl = document.getElementById('events');
        if (eventsEl) {
          eventsEl.scrollIntoView({ behavior: 'smooth' });
        }
      },
      icon: Compass,
      accentColor: 'text-cyan-400',
      borderGlow: 'border-cyan-400/80 shadow-[0_0_30px_rgba(0,255,255,0.25)]',
      accentBg: 'bg-cyan-500/10',
      btnClasses: 'bg-cyan-400 hover:bg-cyan-300 text-black shadow-[0_0_20px_rgba(0,255,255,0.35)]',
    },
    {
      id: 'participate',
      number: '02',
      title: 'PARTICIPATE',
      tag: 'COMPETITIVE ARENA',
      description: 'Take part in competitions, challenges, and team-based events.',
      cta: 'VIEW EVENTS',
      action: () => {
        if (onNavigateToEvents) {
          onNavigateToEvents();
        } else {
          const eventsEl = document.getElementById('events');
          if (eventsEl) {
            eventsEl.scrollIntoView({ behavior: 'smooth' });
          }
        }
      },
      icon: Swords,
      accentColor: 'text-red-400',
      borderGlow: 'border-red-400/80 shadow-[0_0_30px_rgba(255,0,51,0.25)]',
      accentBg: 'bg-red-500/10',
      btnClasses: 'bg-red-500 hover:bg-red-400 text-white shadow-[0_0_20px_rgba(255,0,51,0.35)]',
    },
    {
      id: 'learn',
      number: '03',
      title: 'LEARN',
      tag: 'WORKSHOPS & SESSIONS',
      description: 'Join workshops, masterclasses, talks, and expert-led sessions.',
      cta: 'EXPLORE SESSIONS',
      action: () => {
        const eventsEl = document.getElementById('events');
        if (eventsEl) {
          eventsEl.scrollIntoView({ behavior: 'smooth' });
        }
      },
      icon: GraduationCap,
      accentColor: 'text-blue-400',
      borderGlow: 'border-blue-400/80 shadow-[0_0_30px_rgba(59,130,246,0.25)]',
      accentBg: 'bg-blue-500/10',
      btnClasses: 'bg-blue-500 hover:bg-blue-400 text-white shadow-[0_0_20px_rgba(59,130,246,0.35)]',
    },
  ];

  return (
    <section
      id="passes"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#040404] overflow-hidden"
    >
      {/* Background Cybernetic Ambient Lines */}
      <div className="absolute inset-0 digital-grid opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-cyan-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Central Gateway Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1 bg-black/80 border border-cyan-400/40 text-xs font-mono uppercase tracking-[0.25em] text-cyan-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="font-semibold">NEXUS ACCESS GATEWAY</span>
            <span className="w-4 h-[1px] bg-cyan-400/50" />
            <span className="text-white/70">OPEN FEST</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight uppercase leading-tight mb-4">
            ENTER <span className="rgb-text">NEXUS</span>
          </h2>
          
          <p className="text-base sm:text-lg lg:text-xl font-display font-medium text-neutral-300 tracking-wide max-w-xl mx-auto leading-relaxed">
            Choose how you want to experience Nexus.
          </p>
        </div>

        {/* Central Connecting Conduit (Desktop) */}
        <div className="hidden lg:flex items-center justify-center mb-8 relative">
          <div className="w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent relative">
            {/* Center Junction Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1 bg-black border border-white/20 text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>SELECT YOUR ENTRY VECTOR</span>
            </div>
          </div>
        </div>

        {/* 3 Immersive Participation Pathway Gateway Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-14">
          {pathways.map((pathway, idx) => {
            const IconComponent = pathway.icon;
            const isSelected = activePathway === idx;

            return (
              <div
                key={pathway.id}
                id={`pathway-${pathway.id}`}
                onMouseEnter={() => setActivePathway(idx)}
                className={`relative p-6 sm:p-8 lg:p-9 bg-black/85 border transition-all duration-400 flex flex-col justify-between group overflow-hidden ${
                  isSelected
                    ? `${pathway.borderGlow} bg-black/95 scale-[1.02]`
                    : 'border-white/10 hover:border-white/30 hover:bg-black/90'
                }`}
              >
                {/* Top Animated Accent Beam */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[2px] transition-all duration-500 ${
                    isSelected ? 'bg-cyan-400' : 'bg-transparent group-hover:bg-white/30'
                  }`}
                />

                {/* Card Interior Upper Content */}
                <div className="w-full">
                  {/* Top Metadata Row: Icon, Tag & Pathway Number */}
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div
                      className={`w-11 h-11 rounded-sm border flex items-center justify-center transition-all duration-300 ${
                        isSelected
                          ? `${pathway.accentBg} ${pathway.borderGlow} ${pathway.accentColor}`
                          : 'bg-white/[0.03] border-white/10 text-neutral-400 group-hover:text-white group-hover:border-white/20'
                      }`}
                    >
                      <IconComponent className="w-5 h-5 shrink-0" />
                    </div>

                    <div className="flex flex-col items-end text-right">
                      <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
                        PATHWAY
                      </span>
                      <span className={`text-sm font-mono font-black tracking-widest ${pathway.accentColor}`}>
                        {pathway.number}
                      </span>
                    </div>
                  </div>

                  {/* Pathway Title & Sub-tag */}
                  <div className="mb-4 flex flex-col items-center justify-center text-center">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-neutral-400 uppercase block mb-1.5">
                      {pathway.tag}
                    </span>
                    <h3
                      className={`text-xl sm:text-xl lg:text-2xl font-display font-black tracking-wide uppercase transition-colors duration-300 leading-tight text-center w-full max-w-full px-1 ${
                        isSelected ? pathway.accentColor : 'text-white group-hover:text-neutral-100'
                      }`}
                    >
                      {pathway.title}
                    </h3>
                  </div>

                  {/* Pathway Description (Ensured naturally wrapping, clean typography) */}
                  <p className="text-xs sm:text-sm font-sans text-neutral-300 font-light text-center leading-relaxed mb-6 break-words">
                    {pathway.description}
                  </p>
                </div>

                {/* Pathway Action Footer */}
                <div className="pt-6 border-t border-white/10 w-full mt-auto">
                  <button
                    id={`btn-pathway-${pathway.id}`}
                    onClick={pathway.action}
                    className={`w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? pathway.btnClasses
                        : 'bg-white/[0.04] text-white border border-white/15 hover:bg-white/[0.08] hover:border-white/30'
                    }`}
                  >
                    <span>{pathway.cta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verification & Institutional Policy Note */}
        <div className="p-6 sm:p-7 bg-black/80 border border-white/15 flex flex-col sm:flex-row items-start gap-4 backdrop-blur-xl">
          <div className="p-2 rounded-xs bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm font-mono text-neutral-300 leading-relaxed uppercase tracking-wider">
            <strong className="text-white font-bold mr-2">STUDENT VERIFICATION POLICY:</strong>
            Valid college ID is required for on-campus accreditation during fest days at Jai Hind College, Mumbai. Individual event slots and team quotas are allocated on a strictly first-come basis once official portals unlock.
          </div>
        </div>

      </div>
    </section>
  );
};


