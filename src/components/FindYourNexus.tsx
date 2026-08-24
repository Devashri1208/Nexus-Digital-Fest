import React, { useState } from 'react';
import { Palette, Compass, Zap, Users, Sparkles, ArrowRight } from 'lucide-react';

interface RoleProfile {
  id: string;
  number: string;
  role: string;
  tagline: string;
  response: string;
  extendedInsight: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  borderColor: string;
  glowColor: string;
  gradientText: string;
}

export const FindYourNexus: React.FC = () => {
  const [selectedRoleId, setSelectedRoleId] = useState<string>('creator');

  const profiles: RoleProfile[] = [
    {
      id: 'creator',
      number: '01',
      role: 'THE CREATOR',
      tagline: 'Turn ideas into visuals, content, campaigns, and experiences.',
      response: 'Nexus is your canvas.',
      extendedInsight: 'Explore workshops, digital design sprint challenges, and brand media tracks crafted to showcase your aesthetic vision to the world.',
      icon: Palette,
      accentColor: 'text-cyan-400',
      borderColor: 'border-cyan-400',
      glowColor: 'rgba(0, 255, 255, 0.3)',
      gradientText: 'from-cyan-400 to-blue-500',
    },
    {
      id: 'strategist',
      number: '02',
      role: 'THE STRATEGIST',
      tagline: 'Solve problems, build ideas, and think beyond the obvious.',
      response: 'Nexus is your challenge.',
      extendedInsight: 'Dive into case competitions, marketing war rooms, and live business analytics simulations that put your strategic acumen to the test.',
      icon: Compass,
      accentColor: 'text-white',
      borderColor: 'border-white',
      glowColor: 'rgba(255, 255, 255, 0.3)',
      gradientText: 'from-white to-neutral-400',
    },
    {
      id: 'explorer',
      number: '03',
      role: 'THE EXPLORER',
      tagline: 'Discover new tools, experiences, perspectives, and possibilities.',
      response: 'Nexus is your playground.',
      extendedInsight: 'Immerse yourself in interactive tech installations, keynote speaker panels, and dynamic showcases breaking new digital frontiers.',
      icon: Zap,
      accentColor: 'text-red-400',
      borderColor: 'border-red-400',
      glowColor: 'rgba(255, 0, 51, 0.3)',
      gradientText: 'from-red-400 to-amber-500',
    },
    {
      id: 'connector',
      number: '04',
      role: 'THE CONNECTOR',
      tagline: 'Collaborate, meet people, and build meaningful opportunities.',
      response: 'Nexus is your network.',
      extendedInsight: 'Engage in open mixers, team hackathons, and direct mentorship touchpoints connecting student talent with industry leaders.',
      icon: Users,
      accentColor: 'text-cyan-300',
      borderColor: 'border-cyan-300',
      glowColor: 'rgba(0, 255, 255, 0.3)',
      gradientText: 'from-cyan-300 to-teal-400',
    },
  ];

  const activeProfile = profiles.find((p) => p.id === selectedRoleId) || profiles[0];
  const ActiveIcon = activeProfile.icon;

  return (
    <section
      id="discovery"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#050505] overflow-hidden"
    >
      {/* Background Subtle Cyber Atmosphere */}
      <div className="absolute inset-0 digital-grid opacity-25 pointer-events-none" />
      <div className="absolute -top-40 right-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 left-1/4 w-[500px] h-[500px] bg-red-500/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-black/80 border border-white/10 text-xs font-mono uppercase tracking-[0.25em] text-neutral-400 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-400 font-medium">DISCOVERY MATCH</span>
            <span className="w-4 h-[1px] bg-white/20" />
            <span className="text-white/60">ROLE PROFILES</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight uppercase leading-tight mb-4">
            FIND YOUR <span className="rgb-text">NEXUS</span>
          </h2>

          <p className="text-lg sm:text-xl font-display font-medium text-neutral-200 tracking-wide mb-3">
            What brings you to Nexus?
          </p>

          <p className="text-sm sm:text-base font-sans text-neutral-400 font-light max-w-xl mx-auto leading-relaxed">
            Discover the side of Nexus that matches the way you think, create, and connect.
          </p>
        </div>

        {/* 4 Interactive Role Selection Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {profiles.map((profile) => {
            const isSelected = selectedRoleId === profile.id;
            const IconComponent = profile.icon;

            return (
              <button
                key={profile.id}
                id={`role-select-${profile.id}`}
                onClick={() => setSelectedRoleId(profile.id)}
                className={`relative p-6 sm:p-7 text-left transition-all duration-400 flex flex-col justify-between group overflow-hidden border cursor-pointer ${
                  isSelected
                    ? `bg-black/90 ${profile.borderColor} shadow-[0_0_30px_${profile.glowColor}]`
                    : 'bg-black/40 border-white/10 hover:border-white/30 hover:bg-black/60'
                }`}
              >
                {/* Top Glowing Accent Line */}
                {isSelected && (
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: isSelected ? 'currentColor' : 'transparent' }}
                  />
                )}

                {/* Card Header: Number & Role Icon */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-10 h-10 rounded-sm flex items-center justify-center border transition-all duration-300 ${
                        isSelected
                          ? `bg-white/10 ${profile.borderColor} ${profile.accentColor}`
                          : 'bg-white/[0.03] border-white/10 text-neutral-400 group-hover:text-white group-hover:border-white/20'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-white/30 tracking-widest">
                      {profile.number}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3
                    className={`text-lg sm:text-xl font-display font-extrabold tracking-wide uppercase transition-colors duration-300 mb-2.5 ${
                      isSelected ? profile.accentColor : 'text-white group-hover:text-neutral-100'
                    }`}
                  >
                    {profile.role}
                  </h3>

                  <p className="text-xs sm:text-sm font-sans text-neutral-300 font-light leading-relaxed">
                    {profile.tagline}
                  </p>
                </div>

                {/* Bottom Selection Indicator */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span
                    className={`text-[11px] font-mono tracking-widest uppercase transition-colors ${
                      isSelected ? profile.accentColor : 'text-neutral-500 group-hover:text-neutral-300'
                    }`}
                  >
                    {isSelected ? 'ACTIVE PROFILE' : 'SELECT ROLE'}
                  </span>
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      isSelected
                        ? 'bg-cyan-400 scale-125 ring-4 ring-cyan-400/20'
                        : 'bg-white/10 group-hover:bg-white/30'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Tailored Profile Resonance Response Box */}
        <div
          id="nexus-role-resonance-box"
          className="relative p-8 sm:p-12 bg-black/80 border border-white/15 backdrop-blur-xl overflow-hidden transition-all duration-500"
        >
          {/* Subtle Ambient Light Lines */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
          <div className="absolute inset-0 digital-grid opacity-15 pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono tracking-[0.2em] text-neutral-400 uppercase">
                  MATCHED PROFILE // {activeProfile.role}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              </div>

              {/* Dynamic Tailored Statement */}
              <h4 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white uppercase">
                {activeProfile.response.split('your')[0]}
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${activeProfile.gradientText}`}>
                  your {activeProfile.response.split('your')[1]}
                </span>
              </h4>

              <p className="text-sm sm:text-base font-sans text-neutral-300 font-light leading-relaxed">
                {activeProfile.extendedInsight}
              </p>
            </div>

            {/* Profile Glyph Emblem */}
            <div className="flex items-center justify-start md:justify-end">
              <div className="p-6 border border-white/10 bg-white/[0.02] flex flex-col items-center justify-center text-center min-w-[160px]">
                <ActiveIcon className={`w-8 h-8 ${activeProfile.accentColor} mb-2 transition-transform duration-500 scale-110`} />
                <span className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                  {activeProfile.role}
                </span>
                <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mt-0.5">
                  Nexus 2026 Track
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

