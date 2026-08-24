import React, { useState } from 'react';
import { Target, Compass, ShieldCheck, Sparkles, TrendingUp, Cpu } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bds' | 'fest' | 'matrix'>('fest');

  return (
    <section
      id="about"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#050505] overflow-hidden"
    >
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 digital-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-mono text-cyan-400 uppercase tracking-[0.2em] mb-3">
              <span className="w-2 h-[1px] bg-cyan-400" />
              <span>SECTION 02 // IDENTITY & PURPOSE</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight uppercase">
              WHAT IS <span className="rgb-text">NEXUS?</span>
            </h2>
          </div>
          <div className="max-w-md text-xs font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">
            A digital fest initiated by the <strong className="text-white font-semibold">Bachelor of Digital Strategy (BDS)</strong> programme at Jai Hind College, Mumbai.
          </div>
        </div>

        {/* Primary Concise Statement Hero Card */}
        <div className="relative p-8 sm:p-12 bg-black/60 border border-white/10 backdrop-blur-xl shadow-2xl mb-16 overflow-hidden">
          {/* Subtle Top Glowing Line */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-neutral-100 leading-snug">
                Nexus is a student-driven digital fest where{' '}
                <span className="text-cyan-400 underline decoration-cyan-500/40 underline-offset-8">technology</span>,{' '}
                <span className="text-white underline decoration-white/30 underline-offset-8">creativity</span>, and{' '}
                <span className="text-blue-400 underline decoration-blue-500/40 underline-offset-8">business</span> converge to turn ideas into real-world impact.
              </p>
              <p className="mt-6 text-sm text-neutral-300 font-sans leading-relaxed max-w-2xl">
                Unlike conventional college festivals that focus strictly on passive entertainment, Nexus serves as a live exhibition of digital capabilities — challenging students to solve real market problems, master cutting-edge toolchains, and forge meaningful industry connections.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="p-4 bg-black/80 border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">BDS INITIATIVE</div>
                  <div className="text-[11px] font-mono text-neutral-400">Jai Hind College Autonomous</div>
                </div>
              </div>

              <div className="p-4 bg-black/80 border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">STUDENT-LED ECOSYSTEM</div>
                  <div className="text-[11px] font-mono text-neutral-400">Collaborative & Cross-Collegiate</div>
                </div>
              </div>

              <div className="p-4 bg-black/80 border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">STRATEGIC IMMERSION</div>
                  <div className="text-[11px] font-mono text-neutral-400">Real briefs, war rooms & masterclasses</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The Nexus Mindset - Visual Brand Statement */}
        <div className="mb-20 relative overflow-hidden p-8 sm:p-12 lg:p-16 bg-black/70 border border-white/10 backdrop-blur-xl">
          {/* Subtle Cyber Grid / Light Line Elements */}
          <div className="absolute inset-0 digital-grid opacity-20 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
          
          <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
            {/* Section Sub-heading */}
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-neutral-400 mb-8">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-cyan-400 font-semibold">THE NEXUS MINDSET</span>
              <span className="w-6 h-[1px] bg-white/20" />
            </div>

            {/* Primary Typographic Focus - Flex Wrap & Fluid Scaling */}
            <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 md:gap-x-4 gap-y-2 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-display font-black tracking-tight text-white uppercase text-center leading-snug w-full px-2">
              <span className="hover:text-cyan-400 transition-colors duration-300">DIGITAL</span>
              <span className="text-cyan-500/60 font-light select-none">×</span>
              <span className="hover:text-white transition-colors duration-300">CREATIVE</span>
              <span className="text-blue-500/60 font-light select-none">×</span>
              <span className="hover:text-blue-400 transition-colors duration-300">STRATEGIC</span>
              <span className="text-red-500/60 font-light select-none">×</span>
              <span className="hover:text-red-400 transition-colors duration-300">INNOVATIVE</span>
            </div>

            {/* Subtle Divider Line with Central Node */}
            <div className="w-full max-w-md my-8 flex items-center justify-center gap-3">
              <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-white/20" />
              <div className="w-1.5 h-1.5 rotate-45 border border-cyan-400 bg-cyan-400/30" />
              <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-white/20 to-white/20" />
            </div>

            {/* Supporting Line */}
            <p className="text-sm sm:text-base lg:text-lg font-sans text-neutral-300 font-light tracking-wide max-w-2xl leading-relaxed">
              Where technology meets creativity, strategy meets execution, and student talent meets opportunity.
            </p>
          </div>
        </div>

        {/* BDS at Jai Hind College Feature Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="p-6 bg-black/60 border border-white/10 hover:border-cyan-400/40 transition-colors">
            <div className="w-8 h-8 bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center mb-4 text-cyan-400">
              <Compass className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white mb-2">WHERE IDEAS CONNECT</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">
              Serving as the bridge between creative ideas and measurable business value, where students learn how strategic storytelling drives real adoption.
            </p>
          </div>

          <div className="p-6 bg-black/60 border border-white/10 hover:border-blue-400/40 transition-colors">
            <div className="w-8 h-8 bg-blue-500/10 border border-blue-500/30 flex items-center justify-center mb-4 text-blue-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white mb-2">JAI HIND LEGACY</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">
              Rooted in South Mumbai's prestigious Jai Hind College heritage, scaling modern curricula into impactful, industry-aligned student experiences.
            </p>
          </div>

          <div className="p-6 bg-black/60 border border-white/10 hover:border-red-400/40 transition-colors">
            <div className="w-8 h-8 bg-red-500/10 border border-red-500/30 flex items-center justify-center mb-4 text-red-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white mb-2">DIGITAL FIRST BY DESIGN</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">
              Every event, matrix prompt, and interactive installation reflects genuine digital transformation practices, not superficial fest trends.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
