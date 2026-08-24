import React, { useState } from 'react';
import { Lightbulb, Code2, Flame, Share2, ArrowRight } from 'lucide-react';
import { PillarCategory } from '../types';

interface EcosystemSectionProps {
  onSelectPillar?: (pillar: PillarCategory) => void;
}

interface JourneyStage {
  step: string;
  title: string;
  desc: string;
  color: string;
  borderAccent: string;
  glowColor: string;
  icon: React.ReactNode;
}

export const EcosystemSection: React.FC<EcosystemSectionProps> = () => {
  const [activeStage, setActiveStage] = useState<number | null>(null);

  const stages: JourneyStage[] = [
    {
      step: '01',
      title: 'IDEATE',
      desc: 'Ideas begin with curiosity, questions, and bold possibilities.',
      color: 'text-cyan-400',
      borderAccent: 'border-cyan-400',
      glowColor: 'rgba(0, 255, 255, 0.4)',
      icon: <Lightbulb className="w-5 h-5 text-cyan-400" />,
    },
    {
      step: '02',
      title: 'CREATE',
      desc: 'Students turn ideas into campaigns, experiences, products, and solutions.',
      color: 'text-white',
      borderAccent: 'border-white/80',
      glowColor: 'rgba(255, 255, 255, 0.4)',
      icon: <Code2 className="w-5 h-5 text-white" />,
    },
    {
      step: '03',
      title: 'CHALLENGE',
      desc: 'Students test their skills through competitions, real-world problems, and collaborative challenges.',
      color: 'text-red-400',
      borderAccent: 'border-red-400',
      glowColor: 'rgba(255, 0, 51, 0.4)',
      icon: <Flame className="w-5 h-5 text-red-400" />,
    },
    {
      step: '04',
      title: 'CONNECT',
      desc: 'Ideas meet people, industry, and opportunities beyond the classroom.',
      color: 'text-cyan-300',
      borderAccent: 'border-cyan-300',
      glowColor: 'rgba(0, 255, 255, 0.4)',
      icon: <Share2 className="w-5 h-5 text-cyan-300" />,
    },
  ];

  return (
    <section
      id="ecosystem"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#050505] overflow-hidden"
    >
      {/* Background Subtle Digital Grid */}
      <div className="absolute inset-0 digital-grid opacity-30 pointer-events-none" />

      {/* Ambient Lighting Accents */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-cyan-400 mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>THE STUDENT JOURNEY</span>
            <span className="w-8 h-[1px] bg-white/20" />
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight uppercase leading-tight mb-4">
            FROM IDEA TO <span className="rgb-text">IMPACT</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 font-sans font-light leading-relaxed max-w-2xl">
            Where curiosity becomes creation, challenges become experience, and student talent meets the real world.
          </p>
        </div>

        {/* Horizontal Continuous Journey Flow */}
        <div className="relative">
          {/* Continuous Progression Track (Desktop/Tablet) */}
          <div className="hidden lg:block absolute top-[44px] left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500/30 via-white/20 to-cyan-400/40 z-0">
            {/* Pulsing Light Data Packet running across the track */}
            <div className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" />
          </div>

          {/* 4-Stage Connected Journey Nodes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
            {stages.map((stage, idx) => {
              const isHovered = activeStage === idx;
              return (
                <div
                  key={stage.step}
                  onMouseEnter={() => setActiveStage(idx)}
                  onMouseLeave={() => setActiveStage(null)}
                  className="group relative flex flex-col pt-2 lg:pt-0 transition-all duration-300 cursor-default"
                >
                  {/* Top Node & Number Station */}
                  <div className="flex items-center gap-4 mb-6">
                    {/* Node Anchor on the Progression Track */}
                    <div
                      className={`relative w-12 h-12 rounded-full flex items-center justify-center bg-black border transition-all duration-300 ${
                        isHovered
                          ? `${stage.borderAccent} shadow-[0_0_20px_${stage.glowColor}] scale-110`
                          : 'border-white/20 group-hover:border-cyan-400/60'
                      }`}
                    >
                      {stage.icon}

                      {/* Ping Ring on Hover */}
                      {isHovered && (
                        <div
                          className="absolute inset-0 rounded-full animate-ping opacity-30 border"
                          style={{ borderColor: stage.borderAccent }}
                        />
                      )}
                    </div>

                    {/* Step Number */}
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xs font-mono text-white/30 tracking-widest">STAGE</span>
                      <span className={`text-sm font-mono font-bold tracking-widest ${stage.color}`}>
                        {stage.step}
                      </span>
                    </div>

                    {/* Desktop Step Arrow Indicator */}
                    {idx < stages.length - 1 && (
                      <div className="hidden lg:block ml-auto text-white/10 group-hover:text-cyan-400/40 transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </div>

                  {/* Stage Typography & Narrative */}
                  <div className="space-y-3 pr-2">
                    <div className="flex items-center gap-3">
                      <h3
                        className={`text-xl sm:text-2xl font-display font-extrabold tracking-wider uppercase transition-colors duration-300 ${
                          isHovered ? stage.color : 'text-white'
                        }`}
                      >
                        {stage.title}
                      </h3>
                    </div>

                    {/* Subtle Divider accent */}
                    <div
                      className={`h-[1px] transition-all duration-500 ${
                        isHovered ? 'w-16 bg-cyan-400' : 'w-8 bg-white/20'
                      }`}
                    />

                    <p className="text-sm text-neutral-300 font-sans font-light leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>

                  {/* Mobile Connecting Line (Vertical) */}
                  {idx < stages.length - 1 && (
                    <div className="lg:hidden w-[2px] h-8 bg-gradient-to-b from-white/20 to-transparent ml-6 my-2" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

